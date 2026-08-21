## Float and Grid in CSS

Float is one of the older tools CSS gives us for controlling layout. It was built for wrapping text around images, the way a magazine wraps a column of text around a photo, and it still does that job well. Floating an element to the left pulls it out toward that edge and lets text or other inline content flow around it instead of sitting below.

The trouble started when people used float for entire page layouts, sidebars, columns, grids, the works. A floated element is taken out of the normal document flow, so its parent often collapses to zero height if every child inside it is floated. That's why "clearfix" hacks and the `clear` property exist: `clear` stops an element from sitting next to a float and pushes it below instead. It works, but it's a workaround for something float was never really designed to do.

Grid is the tool built for that job. Instead of nudging elements around one at a time, you define rows and columns on a container (`display: grid`) and place children into that structure directly. You decide the number of tracks, their sizes, and the gaps between them, and the browser handles the rest.

That's the real advantage over float: layouts that used to need clearfixes and workarounds become a couple of lines. Three columns on desktop, one on mobile, no extra markup, just a media query changing `grid-template-columns`. Grid also gives you direct control over alignment, so items line up without depending on how the previous element happened to behave.

Rule of thumb: reach for float when you specifically want text to wrap around something, like an image inside a paragraph. Reach for Grid when you're laying out the page itself, sections, cards, dashboards, galleries. You'll still run into float in older codebases, so it's worth knowing, but for anything new, Grid is almost always the better fit.
