# Image provenance

The owner stated they own or have rights to all images on `https://jnmblock.wixsite.com/mysite`. These files were retrieved from that site’s Wix media URLs and retained locally. Rights have not been independently audited; confirm the final selections before launch. No AutoVitals assets are included.

| Local file | Original Wix media ID | Use |
|---|---|---|
| `logo.png` | `36bc9c_eeabed10a4bc4f548c8f9f3550c7bf9b~mv2.png` | Original oval branding |
| `workshop.jpg` | `36bc9c_0277c23f36de4d239d44d64f6210a9d6~mv2_d_4032_3024_s_4_2.jpg` | Workshop/technician; confirm photo is still current |
| `engine-service.jpg` | `36bc9c_8c1df885fe3f426e9ad47884516cbb94~mv2.jpg` | General service imagery; not represented as a specific customer repair |
| `brake-service.jpg` | `36bc9c_b20231e200964fd0b5f9c90b38456f59~mv2.jpg` | General brake service imagery |
| `suspension.jpg` | `36bc9c_1437c90c7cfb4576bea8047baab98dba~mv2.jpg` | Suspension components |

Media source: `https://static.wixstatic.com/media/` followed by the media ID. Wix’s image delivery endpoint supplied reduced-size versions for the website. Styling applies visual crops and saturation; original Wix media remains unchanged.

The classic car outline is an original simple SVG illustration; it is not a photo of a customer vehicle. Typography uses device-local Arial and Georgia; no remote fonts are required.

The 35 make images in `public/images/vehicles/` were generated for the new vehicle pages and exported as individual WebP files. Each represents the example vehicle identified in its caption. The images are illustrative and do not depict actual Nichols customer vehicles.

Repair-story cards do not use those make images. Exact model photos live in the shared Cloudflare R2 bucket `shopkey-vehicle-stock` under `models/<slug>.webp` or `models/<slug>.jpg`, indexed by `models/manifest.json`. They are representative photos of that make and model, not pictures of a customer’s car. When a model has no file yet, the card uses the shop photo `public/images/workshop-hero.webp`. Generic labels such as Pickup stay on the shop photo. The website Worker reads this bucket and does not write photos.

The service details, city pages, and shop information pages use 54 distinct generated illustrations. The WebP files in `public/images/services/`, `public/images/service-areas/`, and `public/images/shop/` are independent of the live site. Captions identify them as illustrations.
