import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.offsetbox import OffsetImage, AnnotationBbox
import requests
from io import BytesIO
import os

# Data
data = [
    {"rank": 1, "country": "North Korea", "penetration": 0.0, "pop": "26.5M", "gdp": "$32.0B", "code": "kp"},
    {"rank": 2, "country": "Eritrea", "penetration": 8.0, "pop": "3.54M", "gdp": "$2.3B", "code": "er"},
    {"rank": 3, "country": "Comoros", "penetration": 8.5, "pop": "0.87M", "gdp": "$1.6B", "code": "km"},
    {"rank": 4, "country": "Somalia", "penetration": 10.0, "pop": "19.3M", "gdp": "$12.1B", "code": "so"},
    {"rank": 5, "country": "C.A.R.", "penetration": 10.6, "pop": "5.36M", "gdp": "$2.8B", "code": "cf"},
    {"rank": 6, "country": "Burundi", "penetration": 11.3, "pop": "12.3M", "gdp": "$2.2B", "code": "bi"},
    {"rank": 7, "country": "South Sudan", "penetration": 12.1, "pop": "12.7M", "gdp": "$4.7B", "code": "ss"},
    {"rank": 8, "country": "Niger", "penetration": 14.5, "pop": "29.0M", "gdp": "$19.9B", "code": "ne"},
    {"rank": 9, "country": "Kiribati", "penetration": 14.6, "pop": "0.13M", "gdp": "$0.3B", "code": "ki"},
    {"rank": 10, "country": "Burkina Faso", "penetration": 17.0, "pop": "23.5M", "gdp": "$23.3B", "code": "bf"},
]

def get_flag(code):
    url = f"https://flagcdn.com/w160/{code}.png"
    try:
        response = requests.get(url)
        response.raise_for_status()
        return BytesIO(response.content)
    except Exception as e:
        print(f"Error downloading flag for {code}: {e}")
        return None

def create_chart():
    # Style constants
    BG_COLOR = "#1a1a1a"
    TEXT_COLOR = "#ffffff"
    BAR_COLOR = "#ff4444"
    HEADER_COLOR = "#333333"
    
    # Setup figure
    fig, ax = plt.subplots(figsize=(12, 8))
    fig.patch.set_facecolor(BG_COLOR)
    ax.set_facecolor(BG_COLOR)
    
    # Remove axes
    ax.axis('off')
    
    # Title
    plt.title("Top 10 Countries with Lowest Internet Access (2024)", 
              color=TEXT_COLOR, fontsize=20, weight='bold', pad=20)
    
    # Headers
    headers = ["Rank", "Flag", "Country", "Internet Access %", "Population", "GDP"]
    # y-position for headers
    header_y = 10.5
    
    # Column positions (x-coordinates)
    col_pos = {
        "rank": 0.5,
        "flag": 1.5,
        "country": 3.0,
        "internet": 6.5,
        "pop": 9.5,
        "gdp": 11.0
    }
    
    # Draw headers
    for key, x in col_pos.items():
        if key == "internet":
            ax.text(x, header_y, "Internet Access %", color=TEXT_COLOR, weight='bold', ha='center', fontsize=12)
        else:
            name = next(h for h in headers if h.lower().startswith(key) or (key=="pop" and h=="Population") or (key=="gdp" and h=="GDP"))
            ax.text(x, header_y, name, color=TEXT_COLOR, weight='bold', ha='center', fontsize=12)
            
    # Draw separator line
    ax.plot([0, 12], [10.2, 10.2], color='#555555', linewidth=2)
    
    # Draw data rows
    y_pos = 9.5
    row_height = 0.9
    
    for item in data:
        # Rank
        ax.text(col_pos["rank"], y_pos, str(item["rank"]), color=TEXT_COLOR, ha='center', va='center', fontsize=12)
        
        # Flag
        flag_img_data = get_flag(item["code"])
        if flag_img_data:
            img = plt.imread(flag_img_data, format='png')
            imagebox = OffsetImage(img, zoom=0.25) # Adjust zoom as needed
            ab = AnnotationBbox(imagebox, (col_pos["flag"], y_pos), frameon=False)
            ax.add_artist(ab)
        
        # Country
        ax.text(col_pos["country"], y_pos, item["country"], color=TEXT_COLOR, ha='center', va='center', fontsize=12, weight='bold')
        
        # Internet Access Bar
        # Max bar width covers roughly 17% -> mapped to some visual width
        # Let's say 100% width = 4 units in our coord system
        # So 17% is 0.17 * 4 = 0.68 units
        # But visually we want it to be distinct. Maybe we just map 0-20% to the available space?
        # Let's map 0-20% to width of 3 units (from 5.0 to 8.0)
        
        bar_start_x = 5.0
        max_val_display = 20.0
        bar_width = (item["penetration"] / max_val_display) * 3.0
        
        # Draw background bar (dimmer)
        rect_bg = patches.Rectangle((bar_start_x, y_pos - 0.2), 3.0, 0.4, linewidth=0, facecolor='#333333')
        ax.add_patch(rect_bg)
        
        # Draw actual bar
        rect = patches.Rectangle((bar_start_x, y_pos - 0.2), bar_width, 0.4, linewidth=0, facecolor=BAR_COLOR)
        ax.add_patch(rect)
        
        # Text %
        ax.text(bar_start_x + 3.2, y_pos, f"{item['penetration']}%", color=TEXT_COLOR, ha='left', va='center', fontsize=11)
        
        # Population
        ax.text(col_pos["pop"], y_pos, item["pop"], color=TEXT_COLOR, ha='center', va='center', fontsize=12)
        
        # GDP
        ax.text(col_pos["gdp"], y_pos, item["gdp"], color=TEXT_COLOR, ha='center', va='center', fontsize=12)
        
        # Separator line (thin)
        ax.plot([0, 12], [y_pos - 0.45, y_pos - 0.45], color='#333333', linewidth=1)
        
        y_pos -= row_height

    # Set coordinate limits
    ax.set_xlim(0, 12)
    ax.set_ylim(0, 11)
    
    # Save
    plt.tight_layout()
    output_path = "internet_access_top10.png"
    plt.savefig(output_path, facecolor=BG_COLOR, dpi=300, bbox_inches='tight')
    print(f"Chart saved to {output_path}")

if __name__ == "__main__":
    create_chart()
