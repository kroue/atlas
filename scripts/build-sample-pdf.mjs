// Builds public/downloads/atlas-sample-interactive-pdf.pdf: linked contents, bookmarks,
// navigation tabs, link buttons and fillable form fields. Run with: npm run build:pdf
import { writeFileSync, mkdirSync } from "node:fs"
import { PDFDocument, PDFName, PDFString, StandardFonts, rgb } from "pdf-lib"

const OUT = "public/downloads/atlas-sample-interactive-pdf.pdf"
const W = 595.28
const H = 841.89
const NAVY = rgb(0.043, 0.122, 0.227)
const NAVY7 = rgb(0.118, 0.247, 0.431)
const AMBER = rgb(0.961, 0.647, 0.141)
const SOFT = rgb(0.957, 0.965, 0.976)
const LINE = rgb(0.886, 0.902, 0.925)
const BODY = rgb(0.216, 0.255, 0.318)
const WHITE = rgb(1, 1, 1)
const WA = "https://wa.me/639956450415"
const wa = (msg) => `${WA}?text=${encodeURIComponent(msg)}`

const doc = await PDFDocument.create()
doc.setTitle("Atlas Media Solutions: sample interactive PDF")
doc.setAuthor("Atlas Media Solutions")
doc.setSubject(
  "Sample of an interactive PDF with navigation, links and a fillable form",
)
doc.setLanguage("en")
const font = await doc.embedFont(StandardFonts.Helvetica)
const bold = await doc.embedFont(StandardFonts.HelveticaBold)
const ctx = doc.context

const sections = ["Contents", "What we do", "Sample project", "Contact"]
const pages = sections.map(() => doc.addPage([W, H]))

function link(page, [x, y, w, h], target) {
  const action =
    typeof target === "number"
      ? { Dest: [pages[target].ref, "XYZ", null, null, null] }
      : { A: { Type: "Action", S: "URI", URI: PDFString.of(target) } }
  const annot = ctx.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: [x, y, x + w, y + h],
    Border: [0, 0, 0],
    ...action,
  })
  page.node.addAnnot(ctx.register(annot))
}

function text(page, str, x, y, { size = 11, f = font, color = BODY } = {}) {
  page.drawText(str, { x, y, size, font: f, color })
}

function paragraph(page, str, x, y, maxWidth, size = 11, lineGap = 6) {
  const words = str.split(" ")
  let line = ""
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(test, size) > maxWidth) {
      text(page, line, x, y, { size })
      y -= size + lineGap
      line = word
    } else line = test
  }
  if (line) text(page, line, x, y, { size })
  return y - size - lineGap
}

function button(page, label, x, y, target, primary = true) {
  const w = bold.widthOfTextAtSize(label, 11) + 28
  page.drawRectangle({
    x,
    y,
    width: w,
    height: 28,
    color: primary ? AMBER : WHITE,
    borderColor: NAVY,
    borderWidth: primary ? 0 : 1,
  })
  text(page, label, x + 14, y + 10, { size: 11, f: bold, color: NAVY })
  link(page, [x, y, w, 28], target)
  return x + w + 10
}

function chrome(page, index) {
  page.drawRectangle({ x: 0, y: H - 64, width: W, height: 64, color: NAVY })
  // Logo mark, same geometry as app/icon.svg (48-unit grid scaled to 20pt)
  const k = 20 / 48
  const top = H - 22
  page.drawRectangle({
    x: 40,
    y: top - 20,
    width: 20,
    height: 20,
    color: WHITE,
  })
  page.drawSvgPath("M24 9 L39 39 H32.2 L24 22.6 L15.8 39 H9 Z", {
    x: 40,
    y: top,
    scale: k,
    color: NAVY,
  })
  page.drawRectangle({
    x: 40 + 7 * k,
    y: top - 33 * k,
    width: 34 * k,
    height: 3.5 * k,
    color: AMBER,
  })
  text(page, "Atlas", 68, H - 38, { size: 13, f: bold, color: WHITE })
  text(
    page,
    "Media Solutions",
    68 + bold.widthOfTextAtSize("Atlas ", 13),
    H - 38,
    { size: 13, color: WHITE },
  )
  // Section tabs on every page
  let x = 40
  sections.forEach((s, i) => {
    const w = bold.widthOfTextAtSize(s, 10) + 20
    const active = i === index
    page.drawRectangle({
      x,
      y: H - 100,
      width: w,
      height: 24,
      color: active ? NAVY7 : SOFT,
    })
    text(page, s, x + 10, H - 92, {
      size: 10,
      f: bold,
      color: active ? WHITE : NAVY,
    })
    link(page, [x, H - 100, w, 24], i)
    x += w + 6
  })
  // Previous / next
  page.drawLine({
    start: { x: 40, y: 56 },
    end: { x: W - 40, y: 56 },
    thickness: 1,
    color: LINE,
  })
  if (index > 0) {
    text(page, "< Previous", 40, 34, { size: 10, f: bold, color: NAVY7 })
    link(page, [36, 28, 70, 20], index - 1)
  }
  text(page, `${index + 1} / ${sections.length}`, W / 2 - 12, 34, { size: 10 })
  if (index < sections.length - 1) {
    text(page, "Next >", W - 76, 34, { size: 10, f: bold, color: NAVY7 })
    link(page, [W - 80, 28, 48, 20], index + 1)
  }
}

pages.forEach((p, i) => chrome(p, i))

// Page 1: cover and linked contents
{
  const p = pages[0]
  text(p, "Sample document", 40, H - 160, { size: 10, f: bold, color: NAVY7 })
  text(p, "How an interactive", 40, H - 200, { size: 30, f: bold, color: NAVY })
  text(p, "PDF works", 40, H - 236, { size: 30, f: bold, color: NAVY })
  paragraph(
    p,
    "Click any line in the contents below, use the tabs at the top of each page, or open the bookmarks panel in your PDF reader. On the last page you can fill in a form and save it.",
    40,
    H - 276,
    440,
  )
  text(p, "Contents", 40, H - 360, { size: 16, f: bold, color: NAVY })
  sections.slice(1).forEach((s, i) => {
    const y = H - 400 - i * 36
    text(p, s, 40, y, { size: 13, f: bold, color: NAVY7 })
    p.drawLine({
      start: { x: 40, y: y - 3 },
      end: { x: 40 + bold.widthOfTextAtSize(s, 13), y: y - 3 },
      thickness: 0.6,
      color: NAVY7,
    })
    text(p, `Page ${i + 2}`, W - 90, y, { size: 12 })
    p.drawLine({
      start: { x: 40, y: y - 14 },
      end: { x: W - 40, y: y - 14 },
      thickness: 0.5,
      color: LINE,
      dashArray: [2, 2],
    })
    link(p, [40, y - 12, W - 80, 30], i + 1)
  })
  p.drawRectangle({ x: 40, y: 120, width: W - 80, height: 120, color: SOFT })
  text(p, "Try it", 60, 210, { size: 13, f: bold, color: NAVY })
  paragraph(
    p,
    "Each blue underlined line jumps to its page. The buttons below start a phone call and open a WhatsApp chat.",
    60,
    188,
    W - 120,
  )
  let bx = button(p, "Call us", 60, 136, "tel:+639956450415")
  button(p, "Chat on WhatsApp", bx, 136, WA, false)
}

// Page 2: services with link buttons
{
  const p = pages[1]
  text(p, "What we do", 40, H - 160, { size: 26, f: bold, color: NAVY })
  let y = paragraph(
    p,
    "A company profile usually lists services. Here each one opens a WhatsApp chat about that service.",
    40,
    H - 190,
    480,
  )
  const items = [
    [
      "IT and Software",
      "Custom software, websites, mobile apps, dashboards and business systems.",
    ],
    [
      "Digital Media",
      "Social media management, content creation, branding, SEO and paid ads.",
    ],
    [
      "Interactive Documents",
      "Interactive PDFs, company profiles, catalogs, reports and presentations.",
    ],
  ]
  y -= 10
  for (const [title, body] of items) {
    p.drawRectangle({
      x: 40,
      y: y - 76,
      width: W - 80,
      height: 88,
      borderColor: LINE,
      borderWidth: 1,
    })
    text(p, title, 60, y - 14, { size: 14, f: bold, color: NAVY })
    paragraph(p, body, 60, y - 34, W - 240)
    button(
      p,
      "Ask about this",
      W - 160,
      y - 56,
      wa(`Hello Atlas, I would like to ask about ${title}.`),
      false,
    )
    y -= 108
  }
  text(
    p,
    "Links can open web pages, email, phone numbers, WhatsApp chats or videos.",
    40,
    y - 10,
    { size: 10 },
  )
}

// Page 3: sample project
{
  const p = pages[2]
  text(p, "Featured project", 40, H - 160, { size: 26, f: bold, color: NAVY })
  text(
    p,
    "MEEDO water billing system for South Wao Water System, Lanao del Sur",
    40,
    H - 184,
    { size: 11, f: bold, color: NAVY7 },
  )
  const blocks = [
    [
      "The challenge",
      "The water office needed one system for accounts, meter readings, bills and payments. Meter readers work where there is little or no signal, so readings and receipts had to work on the phone offline.",
    ],
    [
      "What we built",
      "An admin console for the office and an Android app for meter readers that computes each bill offline, prints receipts on a Bluetooth printer and syncs to the office once back online.",
    ],
    [
      "The result",
      "Meter reading, billing and collections run in one system, from the reader's phone to the office counter, with every staff action approved and logged.",
    ],
  ]
  let y = H - 224
  for (const [title, body] of blocks) {
    text(p, title, 40, y, { size: 14, f: bold, color: NAVY })
    y = paragraph(p, body, 40, y - 20, W - 80) - 14
  }
  button(
    p,
    "Ask about a similar system",
    40,
    y - 10,
    wa("Hello Atlas, I would like to ask about a system like MEEDO."),
  )
}

// Page 4: fillable form
{
  const p = pages[3]
  const form = doc.getForm()
  text(p, "Request a callback", 40, H - 160, { size: 26, f: bold, color: NAVY })
  paragraph(
    p,
    "Fill in the fields, save the file and send it to us on WhatsApp. Every field below is a real form field.",
    40,
    H - 190,
    480,
  )

  const field = (label, name, x, y, w, h = 26) => {
    text(p, label, x, y + h + 6, { size: 10, f: bold, color: NAVY })
    const f = form.createTextField(name)
    f.addToPage(p, {
      x,
      y,
      width: w,
      height: h,
      font,
      borderColor: rgb(0.48, 0.53, 0.6),
      borderWidth: 1,
      backgroundColor: WHITE,
    })
    return f
  }
  field("Full name", "full_name", 40, H - 270, 250)
  field("Company", "company", 305, H - 270, 250)
  field("Email", "email", 40, H - 330, 250)
  field("Phone", "phone", 305, H - 330, 250)

  text(p, "Service needed", 40, H - 362, { size: 10, f: bold, color: NAVY })
  const dd = form.createDropdown("service")
  dd.addOptions([
    "Website",
    "Software or app",
    "Social media",
    "Branding",
    "Interactive PDF",
    "Other",
  ])
  dd.select("Website")
  dd.addToPage(p, {
    x: 40,
    y: H - 394,
    width: 250,
    height: 26,
    font,
    borderColor: rgb(0.48, 0.53, 0.6),
    borderWidth: 1,
  })

  const msg = field("Message", "message", 40, H - 520, W - 80, 100)
  msg.enableMultiline()

  const cb = form.createCheckBox("call_this_week")
  cb.addToPage(p, {
    x: 40,
    y: H - 556,
    width: 14,
    height: 14,
    borderColor: rgb(0.48, 0.53, 0.6),
    borderWidth: 1,
  })
  text(p, "Please call me this week", 62, H - 553, { size: 11 })

  button(
    p,
    "Send it on WhatsApp",
    40,
    H - 610,
    wa("Hello Atlas, I am sending my filled-in callback request form."),
  )
  form.updateFieldAppearances(font)
}

// Bookmarks panel, mirroring the section tabs
{
  const outlineRef = ctx.nextRef()
  const itemRefs = sections.map(() => ctx.nextRef())
  sections.forEach((s, i) => {
    const item = {
      Title: PDFString.of(s),
      Parent: outlineRef,
      Dest: [pages[i].ref, "XYZ", null, null, null],
    }
    if (i > 0) item.Prev = itemRefs[i - 1]
    if (i < sections.length - 1) item.Next = itemRefs[i + 1]
    ctx.assign(itemRefs[i], ctx.obj(item))
  })
  ctx.assign(
    outlineRef,
    ctx.obj({
      Type: "Outlines",
      First: itemRefs[0],
      Last: itemRefs[itemRefs.length - 1],
      Count: sections.length,
    }),
  )
  doc.catalog.set(PDFName.of("Outlines"), outlineRef)
  doc.catalog.set(PDFName.of("PageMode"), PDFName.of("UseOutlines"))
}

mkdirSync("public/downloads", { recursive: true })
writeFileSync(OUT, await doc.save())
console.log(`Wrote ${OUT}`)
