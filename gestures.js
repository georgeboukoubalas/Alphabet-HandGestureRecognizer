// gestures.js — ASL Alphabet Gesture Definitions for Fingerpose
//
// Each gesture uses curl + direction constraints with weighted scoring
// to maximize recognition accuracy and minimize cross-letter confusion.
//
// Fingerpose API:
//   Curls:      NoCurl (straight), HalfCurl (bent), FullCurl (closed)
//   Directions: VerticalUp, VerticalDown, HorizontalLeft, HorizontalRight,
//               DiagonalUpLeft, DiagonalUpRight, DiagonalDownLeft, DiagonalDownRight
//
// Design principles:
//   1. Always add HalfCurl fallback (weight 0.9) for fingers expected FullCurl
//   2. Add multiple direction alternatives for extended fingers (camera angle varies)
//   3. Use higher weights (1.25) on distinguishing features between similar letters
//   4. Don't add direction constraints for fully curled fingers (unreliable data)
//   5. J and Z use custom static gestures (standard ASL requires motion)


// ============================================================
// LETTER A — Closed fist, thumb straight alongside pointing up
// KEY DIFFERENTIATOR: Thumb is NoCurl + VerticalUp
//   vs S (thumb FullCurl), T (thumb HalfCurl), M (thumb FullCurl)
// ============================================================
const letterA = new fp.GestureDescription('A');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterA.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterA.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterA.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.25);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.9);


// ============================================================
// LETTER B — Flat open hand, all four fingers straight up, thumb folded
// KEY DIFFERENTIATOR: All four fingers NoCurl + VerticalUp
// ============================================================
const letterB = new fp.GestureDescription('B');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterB.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterB.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
    letterB.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 0.9);
    letterB.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 0.9);
}
letterB.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterB.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 0.9);


// ============================================================
// LETTER C — Wide open arc/curve shape, hand sideways
// Fingers and thumb curve but DON'T touch — open gap between them.
// KEY DIFFERENTIATOR vs O: C is MORE OPEN (NoCurl preferred, wider arc)
//   and hand is oriented sideways (horizontal directions preferred).
//   O is a closed circle (HalfCurl, tips touching thumb).
//   Post-processing in index.html checks thumb-index distance.
// ============================================================
const letterC = new fp.GestureDescription('C');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    // C is a wide open arc — fingers are more extended than O
    letterC.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterC.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
    // Hand is typically held sideways for C
    letterC.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 1.0);
    letterC.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 1.0);
    letterC.addDirection(finger, fp.FingerDirection.HorizontalLeft, 0.9);
    letterC.addDirection(finger, fp.FingerDirection.HorizontalRight, 0.9);
    letterC.addDirection(finger, fp.FingerDirection.VerticalUp, 0.8);
}
// Thumb extends out — open gap toward fingers
letterC.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterC.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);
letterC.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 1.0);
letterC.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 1.0);
letterC.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 0.9);
letterC.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 0.9);
letterC.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 0.8);


// ============================================================
// LETTER D — Index pointing up, others curled touching thumb
// KEY DIFFERENTIATOR: Only index is NoCurl, rest curled, thumb HalfCurl
// ============================================================
const letterD = new fp.GestureDescription('D');
letterD.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.25);
letterD.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterD.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterD.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterD.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterD.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterD.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterD.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 0.9);


// ============================================================
// LETTER E — Rock fist: fingers HalfCurl (bent, tips curling inward)
// Like A but fingers MORE OPEN (HalfCurl not FullCurl).
// Thumb folded across front like B/D thumb.
// CRITICAL: fingerpose direction for HalfCurl fingers is VerticalUp
//   (MCP→TIP vector goes upward even when tips bend over), NOT down.
// KEY DIFFERENTIATOR:
//   vs C/O: HalfCurl weight 1.5 outscores C(0.9) and O(1.0) per finger
//   vs A/S/M/N/T: Those use FullCurl. E uses HalfCurl (bent, not closed)
//   vs B: B uses NoCurl (fully straight). E uses HalfCurl (bent)
// ============================================================
const letterE = new fp.GestureDescription('E');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    // HalfCurl strongly preferred — fingers bent but NOT fully closed fist
    letterE.addCurl(finger, fp.FingerCurl.HalfCurl, 1.5);
    letterE.addCurl(finger, fp.FingerCurl.FullCurl, 0.7);
    // Direction: fingerpose reports VerticalUp/DiagonalUp for HalfCurl fingers
    // (MCP-to-TIP vector points upward even though tips bend over)
    letterE.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
    letterE.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 1.0);
    letterE.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 1.0);
}
// Thumb folded across front of palm — like B/D thumb (not poking up like T)
letterE.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterE.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 0.9);


// ============================================================
// LETTER F — Index + Thumb form circle, middle/ring/pinky up
// KEY DIFFERENTIATOR: Three fingers up + index curled (opposite of D)
// ============================================================
const letterF = new fp.GestureDescription('F');
letterF.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.0);
letterF.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.9);
letterF.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterF.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 0.9);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterF.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterF.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
    letterF.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 0.9);
    letterF.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 0.9);
}


// ============================================================
// LETTER G — Index + Thumb pointing sideways, others curled
// KEY DIFFERENTIATOR: Index horizontal + Thumb horizontal
// ============================================================
const letterG = new fp.GestureDescription('G');
letterG.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterG.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalLeft, 1.0);
letterG.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalRight, 1.0);
letterG.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.8);
letterG.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.8);
letterG.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterG.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.8);
letterG.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
letterG.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterG.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterG.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}


// ============================================================
// LETTER H — Index + Middle pointing sideways, others curled
// KEY DIFFERENTIATOR: Two fingers horizontal (vs G one finger horizontal)
// ============================================================
const letterH = new fp.GestureDescription('H');
for (let finger of [fp.Finger.Index, fp.Finger.Middle]) {
    letterH.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterH.addDirection(finger, fp.FingerDirection.HorizontalLeft, 1.0);
    letterH.addDirection(finger, fp.FingerDirection.HorizontalRight, 1.0);
    letterH.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 0.8);
    letterH.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 0.8);
}
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
    letterH.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterH.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterH.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
letterH.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);


// ============================================================
// LETTER I — Pinky up, all others curled (fist with pinky raised)
// KEY DIFFERENTIATOR: Only pinky NoCurl, everything else curled
// ============================================================
const letterI = new fp.GestureDescription('I');
letterI.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.25);
letterI.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
letterI.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterI.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpRight, 0.9);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    letterI.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterI.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterI.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
letterI.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);


// ============================================================
// LETTER K — Index + Middle up, thumb extended touching middle finger
// KEY DIFFERENTIATOR vs V/U/R: Thumb is NoCurl/HalfCurl (extended up)
//   V/U/R all have thumb FullCurl
// ============================================================
const letterK = new fp.GestureDescription('K');
letterK.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterK.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterK.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterK.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
letterK.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
letterK.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
letterK.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterK.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpRight, 0.9);
// Thumb is the KEY differentiator — extended, touching middle finger
letterK.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.25);
letterK.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterK.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
letterK.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterK.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.9);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
    letterK.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterK.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}


// ============================================================
// LETTER L — Index up + Thumb out horizontally forming L shape
// KEY DIFFERENTIATOR: Index vertical + Thumb horizontal
// ============================================================
const letterL = new fp.GestureDescription('L');
letterL.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterL.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterL.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterL.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
letterL.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.8);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.8);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterL.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterL.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}


// ============================================================
// LETTER M — Fist with index, middle, ring over thumb
// Thumb fully tucked under three fingers
// KEY DIFFERENTIATOR: Thumb FullCurl (hidden under 3 fingers)
//   vs A (Thumb NoCurl), N (Thumb HalfCurl), E (fingers HalfCurl)
// ============================================================
const letterM = new fp.GestureDescription('M');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterM.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterM.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
// Thumb fully hidden — this is the key differentiator from N, A, S, T
letterM.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.25);


// ============================================================
// LETTER N — Fist with index and middle over thumb
// Thumb peeks out between middle and ring fingers
// KEY DIFFERENTIATOR: Thumb HalfCurl + horizontal direction
//   vs M (Thumb FullCurl), A (Thumb NoCurl)
// ============================================================
const letterN = new fp.GestureDescription('N');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterN.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterN.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterN.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.25);
// Thumb peeks sideways between middle and ring
letterN.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
letterN.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
letterN.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.8);
letterN.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.8);


// ============================================================
// LETTER O — All fingers curve to form a CLOSED circle (O shape)
// Tips of all fingers meet/touch the thumb tip — very tight
// KEY DIFFERENTIATOR vs C: O is TIGHTER (HalfCurl/FullCurl preferred),
//   fingers curl inward to touch thumb. C is wide open arc.
//   Post-processing in index.html checks thumb-index distance.
// ============================================================
const letterO = new fp.GestureDescription('O');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    // O is a tight circle — fingers curled more than C
    letterO.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
    letterO.addCurl(finger, fp.FingerCurl.FullCurl, 0.8);
    letterO.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 1.0);
    letterO.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 1.0);
    letterO.addDirection(finger, fp.FingerDirection.VerticalUp, 0.9);
    letterO.addDirection(finger, fp.FingerDirection.HorizontalLeft, 0.8);
    letterO.addDirection(finger, fp.FingerDirection.HorizontalRight, 0.8);
}
// Thumb meets fingertips — curled inward
letterO.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterO.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 0.8);
letterO.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
letterO.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 1.0);
letterO.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 1.0);
letterO.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 0.8);
letterO.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 0.8);


// ============================================================
// LETTER P — CUSTOM GESTURE (non-standard ASL)
//   Ring + Pinky extended straight up, Index + Middle + Thumb curled.
//
// WHY CUSTOM: Standard ASL "P" (index + middle pointing DOWN) is
//   frequently misdetected as G, H, or C because downward-pointing
//   fingers read as horizontal under many camera angles.
//
// HOW TO PERFORM:
//   1. Curl your INDEX finger tightly into your palm
//   2. Curl your MIDDLE finger tightly into your palm
//   3. Curl your THUMB down against the curled index/middle
//   4. Extend your RING finger straight up
//   5. Extend your PINKY finger straight up
//   6. It looks like you're holding up your last two fingers ✌️(ring+pinky side)
//
// KEY DIFFERENTIATOR — this combination is unique across ALL letters:
//   vs I: I = pinky only.        P = ring + pinky (two fingers)
//   vs Y: Y = pinky + thumb.     P = ring + pinky (thumb curled)
//   vs S: S = index + pinky.     P = ring + pinky (different pair)
//   vs F: F = middle+ring+pinky. P = ring + pinky only (no middle)
//   vs W: W = index+middle+ring. P = ring + pinky (different trio)
//   vs B: B = all four.          P = ring + pinky only
//   vs all fist letters: P has two fingers extended
// ============================================================
const letterP = new fp.GestureDescription('P');
// INDEX finger — fully curled into palm
letterP.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.25);
letterP.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.8);
// MIDDLE finger — fully curled into palm
letterP.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.25);
letterP.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 0.8);
// RING finger — extended straight up
letterP.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.25);
letterP.addDirection(fp.Finger.Ring, fp.FingerDirection.VerticalUp, 1.0);
letterP.addDirection(fp.Finger.Ring, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterP.addDirection(fp.Finger.Ring, fp.FingerDirection.DiagonalUpRight, 0.9);
// PINKY finger — extended straight up
letterP.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.25);
letterP.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
letterP.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterP.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpRight, 0.9);
// THUMB — fully curled against curled fingers
letterP.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.25);
letterP.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.8);


// ============================================================
// LETTER Q — CUSTOM GESTURE (non-standard ASL)
//   Middle finger ONLY extended straight up, everything else curled.
//
// WHY CUSTOM: Standard ASL "Q" (index + thumb pointing DOWN) is
//   frequently misdetected as G, H, or C because downward-pointing
//   fingers read as horizontal under many camera angles.
//
// HOW TO PERFORM:
//   1. Make a fist
//   2. Extend ONLY your MIDDLE finger straight up
//   3. Keep index, ring, pinky curled tightly
//   4. Keep thumb curled against the side of your fist
//   5. Only your middle finger should be sticking up
//
// KEY DIFFERENTIATOR — this combination is unique across ALL letters:
//   vs D: D = index only.        Q = middle only (different finger)
//   vs I: I = pinky only.        Q = middle only (different finger)
//   vs X: X = index HalfCurl.    Q = middle NoCurl (different finger + curl)
//   vs R: R = index + middle.    Q = middle only (index curled)
//   vs U: U = index + middle.    Q = middle only (index curled)
//   vs all fist letters: Q has one finger extended
// ============================================================
const letterQ = new fp.GestureDescription('Q');
// INDEX finger — fully curled into palm (KEY: distinguishes from D, U, R)
letterQ.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.25);
letterQ.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.8);
// MIDDLE finger — extended straight up (the ONLY extended finger)
letterQ.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.25);
letterQ.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
letterQ.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterQ.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpRight, 0.9);
// RING finger — fully curled
letterQ.addCurl(fp.Finger.Ring, fp.FingerCurl.FullCurl, 1.25);
letterQ.addCurl(fp.Finger.Ring, fp.FingerCurl.HalfCurl, 0.8);
// PINKY finger — fully curled
letterQ.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.25);
letterQ.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.8);
// THUMB — fully curled against side of fist
letterQ.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.25);
letterQ.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.8);


// ============================================================
// LETTER R — Index + Middle up, CROSSED (middle tilted behind index)
//
// Multi-signal strategy (R needs more than one way to beat U):
//   Signal 1: Middle finger HalfCurl (1.5) — crossing bends it slightly
//   Signal 2: Index finger HalfCurl (0.7) — crossing can bend both
//   Signal 3: Middle direction diagonal preferred — crossing tilts it
//   Any of these gives R points that U (strictly NoCurl + VerticalUp) can't get.
//   vs K: Thumb FullCurl(1.25) — K has thumb extended.
// ============================================================
const letterR = new fp.GestureDescription('R');
// Index finger — mostly straight, but crossing may bend it slightly
letterR.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterR.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.7);
letterR.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterR.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterR.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
// Middle finger CROSSED behind index — may read HalfCurl or NoCurl.
// HalfCurl very strongly preferred (1.5). NoCurl accepted (0.7) so R
// can still match when MediaPipe doesn't detect the bend.
letterR.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 1.5);
letterR.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 0.7);
// Crossing tilts the middle finger to the side — diagonal preferred
letterR.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpLeft, 1.0);
letterR.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpRight, 1.0);
letterR.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 0.8);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
    letterR.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterR.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
// Thumb firmly curled — differentiates from K (thumb extended)
letterR.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.25);
letterR.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.8);


// ============================================================
// LETTER S — CUSTOM GESTURE (non-standard ASL)
//   "Horns" / "Rock On" sign: Index + Pinky straight up,
//   Middle + Ring fully curled, Thumb fully curled in.
//
// WHY CUSTOM: Standard ASL "S" (closed fist + thumb across) is nearly
//   identical to T, M, N, A under MediaPipe — all fist variants with
//   subtle thumb differences that the model can't reliably distinguish.
//
// HOW TO PERFORM:
//   1. Curl your middle and ring fingers tightly into your palm
//   2. Curl your thumb down against the curled middle/ring fingers
//   3. Extend your INDEX finger straight up
//   4. Extend your PINKY finger straight up
//   5. You should be making the "rock on" / "devil horns" hand sign 🤘
//
// KEY DIFFERENTIATOR — this combination is unique across ALL letters:
//   vs I: I = pinky only.       S = index + pinky (two fingers)
//   vs Y: Y = pinky + thumb.    S = index + pinky (thumb curled)
//   vs V/U: V/U = index + middle. S = index + pinky (different pair)
//   vs K: K = index + middle + thumb. S = index + pinky (no thumb)
//   vs all fist letters (A/M/N/T): S has two fingers extended
// ============================================================
const letterS = new fp.GestureDescription('S');
// INDEX finger — extended straight up
letterS.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.25);
letterS.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterS.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterS.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
// MIDDLE finger — fully curled into palm
letterS.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.25);
letterS.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 0.8);
// RING finger — fully curled into palm
letterS.addCurl(fp.Finger.Ring, fp.FingerCurl.FullCurl, 1.25);
letterS.addCurl(fp.Finger.Ring, fp.FingerCurl.HalfCurl, 0.8);
// PINKY finger — extended straight up
letterS.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.25);
letterS.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
letterS.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterS.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpRight, 0.9);
// THUMB — fully curled against the middle/ring fingers
letterS.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.25);
letterS.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.8);


// ============================================================
// LETTER T — Tight CLOSED FIST, thumb pressed UP against/behind index
// KEY DIFFERENTIATOR vs E:
//   - T: Thumb pokes UP between index+middle, TOUCHING index
//   - E: Thumb extended DOWN/sideways, NOT touching index
//   - T: Tight fist (FullCurl only)
//   vs S (Thumb FullCurl diagonal), A (Thumb NoCurl).
// ============================================================
const letterT = new fp.GestureDescription('T');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    // T is a tight fist — strictly FullCurl
    letterT.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterT.addCurl(finger, fp.FingerCurl.HalfCurl, 0.5);
}
// Thumb pokes UP — the DEFINING feature of T
// HalfCurl because thumb is pressed against index
letterT.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.25);
// VerticalUp ONLY — strictly upward, narrow acceptance
letterT.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.25);


// ============================================================
// LETTER U — Index + Middle straight up TOGETHER (parallel, close)
// KEY DIFFERENTIATOR vs V: STRICTLY VerticalUp only — no diagonal.
//   When fingers are parallel & close, both point straight up.
//   V has fingers spread, so they point at angles (diagonal).
//   vs K: Thumb FullCurl (K has Thumb NoCurl/HalfCurl extended).
//   vs R: Both NoCurl (R has middle HalfCurl from crossing).
// ============================================================
const letterU = new fp.GestureDescription('U');
// Both fingers MUST be NoCurl — distinguishes from R (middle HalfCurl)
letterU.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.25);
letterU.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.25);
letterU.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.25);
letterU.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.25);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
    letterU.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterU.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterU.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
letterU.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);


// ============================================================
// LETTER V — Index + Middle up SPREAD APART (peace/victory sign)
// KEY DIFFERENTIATOR vs U: Fingers spread → diagonal directions preferred.
//   VerticalUp is penalized (0.8) so U wins when both point straight up.
//   V wins when at least one finger points at a diagonal (spread).
//   vs K: Thumb FullCurl (K has Thumb extended).
// ============================================================
const letterV = new fp.GestureDescription('V');
letterV.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
// V prefers diagonal directions (fingers spread outward)
letterV.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 1.25);
letterV.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 1.25);
letterV.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 0.8);
letterV.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalLeft, 0.8);
letterV.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalRight, 0.8);
letterV.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
letterV.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpLeft, 1.25);
letterV.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpRight, 1.25);
letterV.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 0.8);
letterV.addDirection(fp.Finger.Middle, fp.FingerDirection.HorizontalLeft, 0.8);
letterV.addDirection(fp.Finger.Middle, fp.FingerDirection.HorizontalRight, 0.8);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
    letterV.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterV.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterV.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
letterV.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);


// ============================================================
// LETTER W — Index + Middle + Ring up, pinky + thumb curled
// KEY DIFFERENTIATOR: Three fingers up (vs V two, B four)
// ============================================================
const letterW = new fp.GestureDescription('W');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    letterW.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterW.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
    letterW.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 0.9);
    letterW.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 0.9);
}
letterW.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.25);
letterW.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.9);
letterW.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
letterW.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);


// ============================================================
// LETTER X — Index half-curled (hook/bent), rest fully curled
// KEY DIFFERENTIATOR: Index HalfCurl (only letter with this)
// ============================================================
const letterX = new fp.GestureDescription('X');
letterX.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 1.25);
letterX.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterX.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterX.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterX.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterX.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterX.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
letterX.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);


// ============================================================
// LETTER Y — Thumb + Pinky extended out, middle three curled
// KEY DIFFERENTIATOR: Thumb NoCurl + Pinky NoCurl + middle 3 FullCurl
// ============================================================
const letterY = new fp.GestureDescription('Y');
letterY.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterY.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 1.0);
letterY.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 1.0);
letterY.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 0.9);
letterY.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 0.9);
letterY.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
letterY.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
letterY.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterY.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpRight, 0.9);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    letterY.addCurl(finger, fp.FingerCurl.FullCurl, 1.25);
    letterY.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}


// ============================================================
// LETTER J — CUSTOM STATIC GESTURE (non-standard ASL)
//   Middle + Ring extended straight up, Index + Pinky + Thumb curled.
//
// WHY CUSTOM: Standard ASL "J" requires a motion (drawing the letter
//   J in the air with the pinky). Motion gestures can't be detected
//   with Fingerpose's static pose system, so we use a unique static
//   hand shape instead.
//
// HOW TO PERFORM:
//   1. Curl your INDEX finger tightly into your palm
//   2. Extend your MIDDLE finger straight up
//   3. Extend your RING finger straight up
//   4. Curl your PINKY finger tightly into your palm
//   5. Curl your THUMB against the curled index/pinky
//   6. Only your two CENTER fingers (middle + ring) should be up
//
// KEY DIFFERENTIATOR — this combination is unique across ALL letters:
//   vs U: U = index + middle.    J = middle + ring (shifted one finger)
//   vs P: P = ring + pinky.      J = middle + ring (shifted one finger)
//   vs V: V = index + middle.    J = middle + ring (different pair)
//   vs W: W = index+middle+ring. J = middle + ring only (no index)
//   vs F: F = middle+ring+pinky. J = middle + ring only (no pinky)
//   vs S: S = index + pinky.     J = middle + ring (completely different)
//   vs Q: Q = middle only.       J = middle + ring (adds ring)
//   vs all fist letters: J has two fingers extended
// ============================================================
const letterJ = new fp.GestureDescription('J');
// INDEX finger — fully curled into palm (KEY: distinguishes from U, V, W)
letterJ.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.25);
letterJ.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.8);
// MIDDLE finger — extended straight up
letterJ.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.25);
letterJ.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
letterJ.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterJ.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpRight, 0.9);
// RING finger — extended straight up
letterJ.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.25);
letterJ.addDirection(fp.Finger.Ring, fp.FingerDirection.VerticalUp, 1.0);
letterJ.addDirection(fp.Finger.Ring, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterJ.addDirection(fp.Finger.Ring, fp.FingerDirection.DiagonalUpRight, 0.9);
// PINKY finger — fully curled (KEY: distinguishes from F)
letterJ.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.25);
letterJ.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.8);
// THUMB — fully curled against the curled index/pinky
letterJ.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.25);
letterJ.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.8);


// ============================================================
// LETTER Z — CUSTOM STATIC GESTURE (non-standard ASL)
//   Thumb + Ring + Pinky extended up, Index + Middle curled.
//
// WHY CUSTOM: Standard ASL "Z" requires a motion (drawing the letter
//   Z in the air with the index finger). Motion gestures can't be
//   detected with Fingerpose's static pose system, so we use a unique
//   static hand shape instead.
//
// HOW TO PERFORM:
//   1. Curl your INDEX finger tightly into your palm
//   2. Curl your MIDDLE finger tightly into your palm
//   3. Extend your RING finger straight up
//   4. Extend your PINKY finger straight up
//   5. Extend your THUMB outward (diagonal/sideways)
//   6. Like the letter P but with your thumb sticking out too
//
// KEY DIFFERENTIATOR — this combination is unique across ALL letters:
//   vs Y: Y = thumb + pinky.          Z = thumb + ring + pinky (adds ring)
//   vs P: P = ring + pinky.           Z = ring + pinky + thumb (adds thumb)
//   vs F: F = middle + ring + pinky.  Z = thumb + ring + pinky (no middle)
//   vs S: S = index + pinky.          Z = thumb + ring + pinky (completely different)
//   vs B: B = all four + thumb half.  Z = ring + pinky + thumb only
//   vs W: W = index+middle+ring.      Z = thumb + ring + pinky (different set)
//   vs all fist letters: Z has three extensions
// ============================================================
const letterZ = new fp.GestureDescription('Z');
// INDEX finger — fully curled into palm (KEY: distinguishes from W, B)
letterZ.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.25);
letterZ.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.8);
// MIDDLE finger — fully curled into palm (KEY: distinguishes from F)
letterZ.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.25);
letterZ.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 0.8);
// RING finger — extended straight up
letterZ.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.25);
letterZ.addDirection(fp.Finger.Ring, fp.FingerDirection.VerticalUp, 1.0);
letterZ.addDirection(fp.Finger.Ring, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterZ.addDirection(fp.Finger.Ring, fp.FingerDirection.DiagonalUpRight, 0.9);
// PINKY finger — extended straight up
letterZ.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.25);
letterZ.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
letterZ.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpLeft, 0.9);
letterZ.addDirection(fp.Finger.Pinky, fp.FingerDirection.DiagonalUpRight, 0.9);
// THUMB — extended outward (KEY: distinguishes from P which has thumb curled)
letterZ.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.25);
letterZ.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 1.0);
letterZ.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 1.0);
letterZ.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 0.9);
letterZ.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 0.9);


// ============================================================
// EXPORT — All gesture descriptions for the estimator
// Full 26-letter alphabet (J and Z use custom static gestures)
// ============================================================
const aslList = [
    letterA, letterB, letterC, letterD, letterE, letterF, letterG, letterH,
    letterI, letterJ, letterK, letterL, letterM, letterN, letterO, letterP,
    letterQ, letterR, letterS, letterT, letterU, letterV, letterW, letterX,
    letterY, letterZ
];