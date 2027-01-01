#!/usr/bin/env python3
"""Derive the Autobahn build configuration of the recompiler from A2 Racer 4's, once, with evidence.

Usage (analysis Python with capstone): tools/recomp/derive_config.py <a2_project_dir>
Writes tools/recomp/config/autobahn-1.01-de.json. Every address of A2's tools/recomp/replacements.py (A2 commit
state 2026-11-03) is translated by tools/match/translate.py; the result names the A2 address and how it was matched.
Byte patches are checked against Autobahn's own bytes. A2's owner fixes (parts 11 to 13) are not part of this
config: they are a separate step (docs/intentional-differences.md).
build.py refuses to run when spel.dat or functions.csv no longer has the hash recorded here.
"""
import hashlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools/match'))
from translate import Translator

A2 = sys.argv[1]
AD = os.path.join(A2, 'original-game-decompiled')
BD = os.path.join(ROOT, 'original-game-decompiled')
SPEL = os.path.join(BD, 'original/install/spel.dat')
FUNCS = os.path.join(BD, 'decompiled/game__spel.dat/functions.csv')
T = Translator(os.path.join(ROOT, 'tools/match/out/spel'), os.path.join(AD, 'original/install/spel.dat'),
               os.path.join(AD, 'decompiled/game__spel.dat/functions.csv'), SPEL, FUNCS)
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
img = open(SPEL, 'rb').read()


def rd(va, n):
    return T._read(img, va, n)


def code(a, why_a2):
    b, how = T.code(a)
    if b is None:
        raise SystemExit('cannot translate %08x (%s): %s' % (a, why_a2, how))
    return dict(addr='0x%08X' % b, a2='0x%08X' % a, match=how, note=why_a2)


# A2 replacements.py, by name: (A2 address, purpose)
FUNCS_A2 = {
    '_chkstk': (0x00559400, 'inline'), '__EH_prolog': (0x0055B39C, 'inline'), '__ftol': (0x00558524, 'inline'),
    'CxxThrowException': (0x005593C0, 'hook'), 'longjmp': (0x0055B100, 'hook'), 'updateClock': (0x004A6700, 'hook: frame clock'),
    'pauseBegin': (0x0044CA80, 'hook: pause and quit dialogs'), 'hudDraw': (0x00484FC0, 'hook: HUD draw'),
    'playerShadow': (0x00443770, 'hook: player shadow'), 'voiceLists': (0x0041BDE0, "hook: the radio's voice lists"),
    'pathGuide': (0x00415E40, 'hook: vehicles on a fixed path'),
    'cornerOnEdge': (0x005055C0, "hook: a body's corner against an edge"),
    'communicatorNext': (0x0048A010, "hook: the communicator's next message"),
    'communicatorPhoto': (0x0048A230, "hook: the communicator's messages and photo"),
    'setjmpGuardA': (0x0051E7A0, 'hook: qhull setjmp caller'),
    'setjmpGuardB': (0x005251C0, 'hook: qhull setjmp caller'), 'WinMain': (0x00458270, 'hook: WinMain'),
    '_CIacos': (0x00558550, 'inline'), '_CIasin': (0x00559E50, 'inline'), '_CIpow': (0x00559960, 'inline'),
    '_memset': (0x0055B700, 'body'), '_memcpy': (0x005580E0, 'body'), '_memmove': (0x0055B3C0, 'body'),
    '_strrchr': (0x00559650, 'body'), '_CIsinh': (0x0055AAF8, 'inline'), '_CIcosh': (0x0055AB02, 'inline'),
    '_CItanh': (0x0055AB09, 'inline'),
}
GUARDED_A2 = [0x00459280, 0x0045A500, 0x0045ADA0, 0x0045C4A0, 0x0045CD70, 0x0045D170, 0x0045DC00, 0x0045DCE0,
              0x0045DE10, 0x0045E780, 0x0045F2F0, 0x0045FD50, 0x00460070, 0x00460F90, 0x004618A0, 0x00462180]
RESUME_A2 = [0x0051E837, 0x005251DD]
ROOTS_A2 = [0x00448CD0, 0x004580E0, 0x0044CF60, 0x0044CB80, 0x004517F0, 0x0044E180, 0x00458020, 0x004C5E40, 0x00458400,
            0x0041C150, 0x00458210, 0x0051E837, 0x005251DD, 0x0051E7A0, 0x005251C0, 0x00484FC0, 0x004CE0D0, 0x004CE030,
            0x00448330, 0x0042E440, 0x004483A0, 0x0042E4A0, 0x004A6840, 0x0044CDA0, 0x00443770]

cfg = dict(build='Autobahn Raser III 1.01 (German), spel.dat linked 2000-10-20 07:59:10 UTC',
           derived_from='A2 Racer 4 tools/recomp/replacements.py through tools/match/translate.py',
           inputs=dict(spel_dat_sha256=sha(SPEL), functions_csv_sha256=sha(FUNCS)),
           functions={k: code(a, w) for k, (a, w) in FUNCS_A2.items()},
           guarded=[code(a, 'particle function that catches its own exceptions') for a in GUARDED_A2],
           resume_entries=[code(a, 'setjmp return address in qhull') for a in RESUME_A2],
           extra_roots=[code(a, 'called from the host') for a in ROOTS_A2])
# No-CD: A2 0x004CD478 `push 0x70` (68 70 ...) -> `jmp short` (EB B6). Translate the instruction, check the bytes.
nocd = code(0x004CD478, "owner's no-CD change (A2-Racer-4-Fixes part 7): the disc search returns instead of failing")
b = int(nocd['addr'], 16)
# A2's bytes are 68 70: push imm32 whose immediate (the message address) differs between builds, so check
# the opcode, the call to the fatal-error function after it, and the exit the jump lands on.
site = rd(b, 10)
fatal = int(code(0x004C4150, 'fatal error')['addr'], 16)
if site[0] != 0x68 or site[5] != 0xE8 or (b + 10 + int.from_bytes(site[6:10], 'little', signed=True)) != fatal:
    raise SystemExit('no-CD site differs: %s' % site.hex())
# The jump target is relative: A2's EB B6 jumps -0x4A from the next instruction. Same code layout here?
a2img = open(os.path.join(AD, 'original/install/spel.dat'), 'rb').read()
a2_tgt = 0x004CD478 + 2 - 0x4A
tgt, how = T.code(a2_tgt)
rel = tgt - (b + 2)
if not -128 <= rel < 0 or rd(tgt, 2) != bytes.fromhex('5e5b'):
    raise SystemExit('no-CD jump target differs')
nocd.update(original=site[:2].hex(), replacement='EB%02X' % (rel & 0xFF), jump_target='0x%08X' % tgt, jump_target_match=how)
# The T key (A2-Racer-4-Fixes 1.5.8 part 19, A2 port 1.2.2): A2 0x0041BE40 `jne` (75 EA) -> `jmp` (EB EA), the jump
# back in the loop over a racer's passing remarks. Check this build's bytes: the call before it goes to the
# function that adds one sample, with `push 1` (passing) three instructions earlier, and the jump lands on the
# loop's `cmp edi, 0x10`.
tkey = code(0x0041BE40, "owner's T key change (A2-Racer-4-Fixes part 19): the loop over a racer's passing remarks skips missing numbers")
b = int(tkey['addr'], 16)
add = int(code(0x0041B9D0, 'adds one passing sample')['addr'], 16)
site = rd(b - 15, 17)
if site[:2] != bytes.fromhex('6a01') or site[6] != 0xE8 or (b - 4 + int.from_bytes(site[7:11], 'little', signed=True)) != add \
        or site[15:] != bytes.fromhex('75ea') or rd(b + 2 - 0x16, 3) != bytes.fromhex('83ff10'):
    raise SystemExit('T key site differs: %s' % site.hex())
tkey.update(original='75ea', replacement='EBEA', jump_target='0x%08X' % (b + 2 - 0x16))
# What the voiceLists hook and tools/check-voices.mjs read and call, for source/host/race.js.
tkey['host'] = {k: dict(zip(('addr', 'match'), ('0x%08X' % r[0], r[1]))) | {'a2': '0x%08X' % a} for k, a, r in
                [(k, a, (T.code(a) if c else T.data(a))) for k, a, c in [
                    ('newList', 0x0041C660, 1), ('addSample', 0x0041B9D0, 1), ('keys', 0x0044EA60, 1),
                    ('radio', 0x005D3118, 0), ('playerCar', 0x006FBA5C, 0), ('nrOpponents', 0x005D2AB0, 0),
                    ('raceRunning', 0x006FB8C0, 0), ('soundTypes', 0x006FBB70, 0)]]}
# The section log (A2 0x00412BF0, end of FUN_004128a0): a bound of 7 * 20 for racer 7, the truck. The same code as
# the Dutch patch in tools/recomp/replacements.py, with this build's operands taken from its own bytes.
log = code(0x00412BF0, "the port's own fix: the section log has 7 racers and the truck of the car update is racer 7; 7 * 20 and up is not logged")
b = int(log['addr'], 16)
old = rd(b, 79)
MASKED = 'a1........8d14808d0496833c85........ff75388b0d........8b15........890c85........52b9........e8........8bc8e8........8b0d........8d0c898d148e890495........'
if old[:2] != bytes.fromhex('8bf0') or any(m != '..' and int(m, 16) != v for m, v in zip([MASKED[i:i + 2] for i in range(0, len(MASKED), 2)], old[2:])):
    raise SystemExit('section log differs: %s' % old.hex())
moved = lambda at: (int.from_bytes(old[at + 1:at + 5], 'little') - 8).to_bytes(4, 'little')  # the calls sit 8 bytes later
new = (old[:10] + bytes.fromhex('8d3496' '81fe8c000000' '733a' '833cb5') + old[16:20] + bytes.fromhex('ff7530') + old[23:35]
       + bytes.fromhex('890cb5') + old[38:42] + old[42:48] + b'\xe8' + moved(48) + b'\x8b\xc8\xe8' + moved(55)
       + bytes.fromhex('8904b5') + old[75:79] + b'\x90' * 4)
log.update(original=old.hex(), replacement=new.hex())
cfg['patches'] = [nocd, tkey, log]
out = os.path.join(HERE, 'config', 'autobahn-1.01-de.json')
json.dump(cfg, open(out, 'w'), indent=1)
print('wrote', out, len(cfg['functions']), 'functions', len(cfg['guarded']), 'guarded', len(cfg['extra_roots']), 'roots, no-CD', nocd['addr'], nocd['replacement'])
