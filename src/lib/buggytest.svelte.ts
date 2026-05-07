// To see that it's really weird bug, just add an empty line instead of 2:

// and the location of the error will change
export function Iamnotevencalled() {
  let a = 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
}

/** Applies one step of a rewritting proof */
export function myBuggyFunction(diagramOrig: Diagram, proofStep: ProofStep, theory: Theory) : Diagram {
  throw new Error("I AM HERE")
}

export function Iamnotevencalledyousee() {
  let a = 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
  a = a + 1
}
