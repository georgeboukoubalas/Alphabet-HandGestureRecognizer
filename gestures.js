// gestures.js

// --- Letter A: Closed Fist (Thumb on side) ---
const letterA = new fp.GestureDescription('A');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterA.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}
letterA.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);

// --- Letter B: Flat Open Hand (Thumb folded in) ---
const letterB = new fp.GestureDescription('B');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterB.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterB.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}
letterB.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);

// --- Letter C: Curved Hand ---
const letterC = new fp.GestureDescription('C');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterC.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
}
letterC.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 2.0);

// --- Letter D: Index Up, Others curled touching thumb ---
const letterD = new fp.GestureDescription('D');
letterD.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterD.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterD.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterD.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
letterD.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);

// --- Letter E: Claw-like, all fingers half curled ---
const letterE = new fp.GestureDescription('E');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterE.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
    letterE.addCurl(finger, fp.FingerCurl.FullCurl, 0.9);
}

// --- Letter F: Index and Thumb form circle, others up ---
const letterF = new fp.GestureDescription('F');
letterF.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.0);
letterF.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterF.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterF.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}

// --- Letter G: Index and Thumb horizontal, others curled ---
const letterG = new fp.GestureDescription('G');
letterG.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterG.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalLeft, 1.0);
letterG.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalRight, 1.0);
letterG.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterG.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter H: Index and Middle horizontal, others curled ---
const letterH = new fp.GestureDescription('H');
letterH.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterH.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Middle]) {
    letterH.addDirection(finger, fp.FingerDirection.HorizontalLeft, 1.0);
    letterH.addDirection(finger, fp.FingerDirection.HorizontalRight, 1.0);
}
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterH.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter I: Pinky up, others curled ---
const letterI = new fp.GestureDescription('I');
letterI.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
letterI.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Thumb]) {
    letterI.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter J: (Starts like I, requires movement) ---
const letterJ = new fp.GestureDescription('J');
letterJ.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Thumb]) {
    letterJ.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter K: Index and Middle up, Thumb up between them ---
const letterK = new fp.GestureDescription('K');
letterK.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterK.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
letterK.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterK.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
    letterK.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter L: Index up, Thumb horizontal ---
const letterL = new fp.GestureDescription('L');
letterL.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterL.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterL.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterL.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter M: Index, Middle, Ring curled over Thumb ---
const letterM = new fp.GestureDescription('M');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterM.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterM.addDirection(finger, fp.FingerDirection.VerticalDown, 1.0);
}
letterM.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);

// --- Letter N: Index, Middle curled over Thumb ---
const letterN = new fp.GestureDescription('N');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterN.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterN.addDirection(finger, fp.FingerDirection.VerticalDown, 1.0);
}
letterN.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);

// --- Letter O: All fingers curved into an O ---
const letterO = new fp.GestureDescription('O');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterO.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
    letterO.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 1.0);
    letterO.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 1.0);
}

// --- Letter P: Like K but pointing down ---
const letterP = new fp.GestureDescription('P');
letterP.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterP.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Middle]) {
    letterP.addDirection(finger, fp.FingerDirection.VerticalDown, 1.0);
    letterP.addDirection(finger, fp.FingerDirection.DiagonalDownLeft, 1.0);
    letterP.addDirection(finger, fp.FingerDirection.DiagonalDownRight, 1.0);
}
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterP.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter Q: Like G but pointing down ---
const letterQ = new fp.GestureDescription('Q');
letterQ.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterQ.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Thumb]) {
    letterQ.addDirection(finger, fp.FingerDirection.VerticalDown, 1.0);
}
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterQ.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter R: Index and Middle crossed (Approximated as both up) ---
const letterR = new fp.GestureDescription('R');
letterR.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterR.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterR.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter S: Fist with Thumb OVER fingers ---
const letterS = new fp.GestureDescription('S');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterS.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}
letterS.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 1.0);
letterS.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 1.0);

// --- Letter T: Fist with Thumb between Index and Middle ---
const letterT = new fp.GestureDescription('T');
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterT.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}
letterT.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);

// --- Letter U: Index and Middle up, together ---
const letterU = new fp.GestureDescription('U');
letterU.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterU.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterU.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter V: Index and Middle up, spread apart ---
const letterV = new fp.GestureDescription('V');
letterV.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterV.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterV.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter W: Index, Middle, Ring up ---
const letterW = new fp.GestureDescription('W');
letterW.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterW.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
letterW.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterW.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter X: Index bent, others curled ---
const letterX = new fp.GestureDescription('X');
letterX.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterX.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter Y: Thumb and Pinky out ---
const letterY = new fp.GestureDescription('Y');
letterY.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterY.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    letterY.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// --- Letter Z: Index out (Starts like D, requires movement) ---
const letterZ = new fp.GestureDescription('Z');
letterZ.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterZ.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Export the gestures to be used in index.html
const aslList = [
    letterA, letterB, letterC, letterD, letterE, letterF, letterG, letterH,
    letterI, letterJ, letterK, letterL, letterM, letterN, letterO, letterP,
    letterQ, letterR, letterS, letterT, letterU, letterV, letterW, letterX,
    letterY, letterZ
];