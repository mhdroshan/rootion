import re

with open('index.html', 'r') as f:
    content = f.read()

# Find the tech-slider content
slider_match = re.search(r'(<div class="tech-slider">)(.*?)(</div>\s*</div>)', content, re.DOTALL)
if not slider_match:
    print("Could not find tech-slider")
    exit(1)

inner_content = slider_match.group(2)

# Find all icon blocks
# Looking for <div class="iconn"> followed by svg and langtitle, but we need to handle the missing </div>
# The pattern seems to be <div class="iconn"> ... <div class="langtitle">NAME</div>
# We want to replace each with <div class="iconn"> ... <div class="langtitle">NAME</div></div>

# First, extract unique icons (the first 13)
# We'll look for <div class="iconn"> and stop before the next <div class="iconn"> or the end
raw_icons = re.split(r'(?=<div class="iconn">)', inner_content)
raw_icons = [icon.strip() for icon in raw_icons if icon.strip()]

# Clean up each icon: remove any trailing mess and ensure it has a closing </div>
cleaned_icons = []
for icon in raw_icons:
    # Remove any existing trailing </div> if it exists to start fresh
    icon = re.sub(r'</div>\s*$', '', icon)
    # Ensure it ends with </div>
    cleaned_icons.append(icon + "</div>")

# We only want the first 13 unique ones (since they were duplicated)
unique_icons = cleaned_icons[:13]

# Rebuild the slider content with proper indentation
new_inner = "\n"
for icon in unique_icons:
    new_inner += "              " + icon + "\n"
# Add duplicates for loop
for icon in unique_icons:
    new_inner += "              " + icon + "\n"

new_content = content[:slider_match.start(2)] + new_inner + "            " + content[slider_match.end(2):]

with open('index.html', 'w') as f:
    f.write(new_content)

print("Fixed HTML structure")
