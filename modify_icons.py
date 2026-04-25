import re

with open('index.html', 'r') as f:
    content = f.read()

# Find the block from <div class="topdetail">Technologies I work on</div> to the next </div></div></div>
start_str = '<div class="topdetail">Technologies I work on</div>\n          <div class="container-fluid">\n            <div class="row">'
end_str = '            </div>\n          </div>'

# Let's use regex to find all <div class="iconn">...</div> within that block.
# Actually, the entire block is:
# <div class="container-fluid">
#   <div class="row">
#      <div class="col-xl-3 langu">
#         ...
#      </div>
#   </div>
# </div>

# Let's just find the start and end of this whole container-fluid section for Technologies.
start_idx = content.find(start_str)
if start_idx == -1:
    print("Could not find start str")
    exit(1)

# Find the next <!-- projects page -->
end_idx = content.find('<!-- projects page -->', start_idx)

# Extract that block
block = content[start_idx:end_idx]

# Find all iconns
iconns = re.findall(r'(<div class="iconn">.*?</div>)', block, re.DOTALL)

print(f"Found {len(iconns)} icons")

# Create the new block
new_slider = '<div class="topdetail">Technologies I work on</div>\n'
new_slider += '          <div class="tech-slider-container">\n'
new_slider += '            <div class="tech-slider">\n'

for iconn in iconns:
    new_slider += "              " + iconn + "\n"
for iconn in iconns:
    new_slider += "              " + iconn + "\n"

new_slider += '            </div>\n'
new_slider += '          </div>\n\n      '

# Replace in content
new_content = content[:start_idx] + new_slider + content[end_idx:]

with open('index.html', 'w') as f:
    f.write(new_content)

print("Done")
