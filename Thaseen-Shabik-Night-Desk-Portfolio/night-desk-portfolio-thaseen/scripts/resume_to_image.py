"""Turn every page of public/resume.pdf into one tall public/images/resume-page.png
(blank space at the bottom of each page is trimmed, so pages join up).
Run from the project folder:  python scripts/resume_to_image.py
Needs:  pip install pymupdf pillow
"""
import io
import fitz
from PIL import Image, ImageChops

doc = fitz.open("public/resume.pdf")
pages = []
for i, p in enumerate(doc):
    im = Image.open(io.BytesIO(p.get_pixmap(dpi=200).tobytes("png"))).convert("RGB")
    if i < len(doc) - 1:  # trim trailing white space, keep a small margin
        box = ImageChops.difference(im, Image.new("RGB", im.size, "white")).getbbox()
        if box:
            im = im.crop((0, 0, im.width, min(im.height, box[3] + 60)))
    pages.append(im)
sheet = Image.new("RGB", (pages[0].width, sum(p.height for p in pages)), "white")
y = 0
for p in pages:
    sheet.paste(p, (0, y))
    y += p.height
sheet.save("public/images/resume-page.png")
print("Saved public/images/resume-page.png")
