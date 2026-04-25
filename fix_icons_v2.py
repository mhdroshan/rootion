import re

with open('index.html', 'r') as f:
    content = f.read()

# Find the tech-slider content
slider_match = re.search(r'(<div class="tech-slider">)(.*?)(</div>\s*</div>)', content, re.DOTALL)
if not slider_match:
    print("Could not find tech-slider")
    exit(1)

inner_content = slider_match.group(2)

# This time, we split by <div class="iconn"> and then find the content until the next <div class="iconn">
# But we need to be careful with nested div tags within SVG (if any, though rare).
# The current issue is missing closing </div> for iconn.
# Structure seems to be: <div class="iconn">\n <svg ...>\n <div class="langtitle">Title</div>

# Let's find all langtitle divs and use them as anchor points
titles = re.findall(r'<div class="langtitle">(.*?)</div>', inner_content)
print(f"Found titles: {titles}")

# Split by iconn and try to isolate each one
blocks = re.split(r'<div class="iconn">', inner_content)
blocks = [b.strip() for b in blocks if b.strip()]

# We take the first 13 (the original unique ones)
unique_blocks = blocks[:13]

cleaned_icons = []
for block in unique_blocks:
    # Remove any stray closing </div> tags that might have survived
    # but keep the one for langtitle
    # A block looks like: <svg ...>\n <div class="langtitle">...</div>
    
    # Let's rebuild each icon tag properly
    icon = '<div class="iconn">\n                ' + block
    # Ensure it ends with exactly one </div> for the iconn container
    # Since langtitle has its own </div>, we just add one more.
    if not icon.strip().endswith('</div></div>'): # if it already has one for langtitle, add one more
         icon = icon.rstrip() + '\n              </div>'
    cleaned_icons.append(icon)

# Rebuild the slider
new_inner = "\n"
for icon in cleaned_icons:
    new_inner += "              " + icon + "\n"
for icon in cleaned_icons:
    new_inner += "              " + icon + "\n"

new_content = content[:slider_match.start(2)] + new_inner + "            " + content[slider_match.end(2):]

with open('index.html', 'w') as f:
    f.write(new_content)

print("Fixed HTML structure v2")
