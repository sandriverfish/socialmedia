import cv2
import numpy as np

def cartoonify_image(input_path, output_path):
    # Read the image
    img = cv2.imread(input_path)
    if img is None:
        print(f"Error: Could not read image at {input_path}")
        return

    # 1. Edge Detection (Combined approach)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    gray_blur = cv2.medianBlur(gray, 7)
    # Adaptive Threshold for bold edges
    edges = cv2.adaptiveThreshold(gray_blur, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, 9, 9)
    # Dilate slighty to make edges clearer
    kernel = np.ones((2,2), np.uint8)
    edges = cv2.erode(edges, kernel, iterations=1) # Erode makes black lines thicker (since it works on white)

    # 2. Color Quantization (K-Means Clustering) for "Cel-shaded" look
    # Convert to standard RGB to avoid weird shifts during K-means
    data = np.float32(img).reshape((-1, 3))
    
    # Define criteria = ( type, max_iter = 10, epsilon = 1.0 )
    criteria = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 0.001)
    
    # Compress to K colors
    k = 9 # Number of colors
    ret, label, center = cv2.kmeans(data, k, None, criteria, 10, cv2.KMEANS_RANDOM_CENTERS)
    center = np.uint8(center)
    result = center[label.flatten()]
    quantized = result.reshape((img.shape))

    # 3. Bilateral Filter for smoothness
    # Apply to the quantized image to smooth out blockiness
    smooth = cv2.bilateralFilter(quantized, 9, 200, 200)

    # 4. Enhance Saturation (Vibrancy)
    hsv = cv2.cvtColor(smooth, cv2.COLOR_BGR2HSV)
    h, s, v = cv2.split(hsv)
    s = cv2.multiply(s, 1.4) # Increase saturation by 40%
    s = np.clip(s, 0, 255).astype(hsv.dtype)
    hsv_enhanced = cv2.merge([h, s, v])
    vibrant = cv2.cvtColor(hsv_enhanced, cv2.COLOR_HSV2BGR)

    # 5. Combine
    # Create color edge mask
    edges_color = cv2.cvtColor(edges, cv2.COLOR_GRAY2BGR)
    cartoon = cv2.bitwise_and(vibrant, edges_color)

    # Save output
    cv2.imwrite(output_path, cartoon)
    print(f"Enhanced cartoon image saved to {output_path}")

if __name__ == "__main__":
    input_file = "/Users/mcao/MyCode/socialmedia/mcao.jpg"
    output_file = "/Users/mcao/MyCode/socialmedia/mcao_ghibli_style_v2.jpg"
    cartoonify_image(input_file, output_file)
