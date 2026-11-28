/* CV DATA. Edit only this file to change the CV section.
   sample:true  = made-up placeholder text (shows a small SAMPLE tag on the page).
   sample:false = real, from his Facebook profile (architect, Giza, Ajna Developments, GUC).
   Replace sample items with real ones, then set sample:false (or delete the flag). */
window.CV = {
  summary: { sample: true, text: "Architect focused on modern residential and commercial design, with hands-on control of finishing from first drawing to final handover." },
  profile: [
    { label: "Title",    value: "Architect",   sample: false },
    { label: "Location", value: "Giza, Egypt", sample: false },
    { label: "Languages", value: "Arabic (native), English (professional)", sample: true }
  ],
  experience: [
    { role: "Architect", org: "Ajna Developments", dates: "2021 to Present", sample: false, datesSample: true,
      points: [
        "Led architectural design and detailing for residential and mixed-use buildings.",
        "Coordinated finishing packages with contractors and tracked progress floor by floor.",
        "Prepared construction drawings and checked work on site against the design."
      ], pointsSample: true }
  ],
  education: [
    { degree: "B.Sc. Architecture", school: "German University in Cairo (GUC)", dates: "2008 to 2013", sample: false, degreeSample: true, datesSample: true }
  ],
  skills: { sample: true, items: ["Architectural design", "Interior finishing", "Construction drawings", "Site supervision", "3D visualisation", "Project coordination"] },
  software: { sample: true, items: ["AutoCAD", "Revit", "SketchUp", "3ds Max", "Lumion", "Adobe Photoshop"] }
};
