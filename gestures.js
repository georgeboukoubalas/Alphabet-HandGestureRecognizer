// gestures.js

// --- Letter A: Closed Fist ---
const letterA = new fp.GestureDescription('A');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterA.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}
letterA.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);

// --- Letter B: Flat Open Hand ---
const letterB = new fp.GestureDescription('B');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterB.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterB.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}
letterB.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);

// --- Letter C: Curved Hand ---
const letterC = new fp.GestureDescription('C');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
    letterC.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
}

// Export the gestures to be used in index.html
const aslList = [letterA, letterB, letterC];