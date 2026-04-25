import re

with open('index.html', 'r') as f:
    content = f.read()

# Pattern for the tech-slider section
slider_match = re.search(r'(<div class="tech-slider">)(.*?)(</div>\s*</div>)', content, re.DOTALL)
if not slider_match:
    print("Could not find tech-slider")
    exit(1)

inner_content = slider_match.group(2)

# Update all SVG width/height to 50 within this section if they are hardcoded
# Some have 2500, 2183 etc. The CSS now forces them to 60px but setting attributes is safer.
updated_inner = re.sub(r'<svg (.*?) width="\d+" height="\d+"', r'<svg \1 width="60" height="60"', inner_content)

new_content = content[:slider_match.start(2)] + updated_inner + content[slider_match.end(2):]

with open('index.html', 'w') as f:
    f.write(new_content)

print("Updated SVG dimensions in HTML")
