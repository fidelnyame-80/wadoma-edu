# Wadoma admissions pilot

A static, mobile-first prototype based on the admissions enquiry journey in AGS-Webpage. Open index.html directly or serve the folder with `python3 -m http.server 8000`. No install or build step.

## Presenting the pilot

Open the page on a phone, tap **Start an enquiry**, select **Use sample details**, then submit. The receipt shows the chosen entry level and topic. **Try another enquiry** resets the demo. The browser sends and stores no form information.

Pitch: “Parents can make a clear admissions enquiry from their phone. Here’s what that looks like for Wadoma. If the pilot fits your process, we can connect it to the channel your admissions team already uses.”

## Reusing it

Edit school.js for the name, initials, entry levels and enquiry topics. Edit the page copy in index.html and the palette in style.css. The Wadoma mark, palette and entry levels are placeholders pending school confirmation.

Upload the contents of this folder to the root of the Wadoma repository. Use any static host for the demo. The submission handler in app.js only demonstrates the flow. A live rollout needs an approved destination and confirmed admissions content before taking real enquiries.
