import Foundation
import CoreGraphics
import ImageIO

func processUnitImage(inputPath: String, outputPath: String) {
    guard let url = CFURLCreateWithFileSystemPath(nil, inputPath as CFString, .cfurlposixPathStyle, false),
          let source = CGImageSourceCreateWithURL(url, nil),
          let img = CGImageSourceCreateImageAtIndex(source, 0, nil) else {
        print("Failed to load \(inputPath)")
        return
    }
    
    let width = img.width
    let height = img.height
    
    // Create bitmap context to read pixels
    let colorSpace = CGColorSpaceCreateDeviceRGB()
    let bytesPerPixel = 4
    let bytesPerRow = bytesPerPixel * width
    var rawData = [UInt8](repeating: 0, count: height * bytesPerRow)
    
    guard let context = CGContext(
        data: &rawData,
        width: width,
        height: height,
        bitsPerComponent: 8,
        bytesPerRow: bytesPerRow,
        space: colorSpace,
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue | CGBitmapInfo.byteOrder32Big.rawValue
    ) else {
        print("Failed to create context")
        return
    }
    
    context.draw(img, in: CGRect(x: 0, y: 0, width: width, height: height))
    
    // Find bounding box where pixel is not near-white (> 245 in R, G, B)
    var minX = width
    var maxX = 0
    var minY = height
    var maxY = 0
    
    for y in 0..<height {
        for x in 0..<width {
            let offset = (y * width + x) * bytesPerPixel
            let r = rawData[offset]
            let g = rawData[offset + 1]
            let b = rawData[offset + 2]
            
            // if not white
            if r < 245 || g < 245 || b < 245 {
                if x < minX { minX = x }
                if x > maxX { maxX = x }
                if y < minY { minY = y }
                if y > maxY { maxY = y }
            }
        }
    }
    
    // If found bounding box, add padding and crop
    let pad = 20
    let cropMinX = max(0, minX - pad)
    let cropMaxX = min(width, maxX + pad)
    let cropMinY = max(0, minY - pad)
    let cropMaxY = min(height, maxY + pad)
    
    let cropWidth = max(1, cropMaxX - cropMinX)
    let cropHeight = max(1, cropMaxY - cropMinY)
    
    // CGImage coordinates have (0,0) at top-left when reading rawData from top, but let's be careful:
    // CoreGraphics context y is inverted if drawn standardly. In rawData, row 0 is top.
    // CGImage.cropping(to:) uses image coordinates where y=0 is top.
    let cropRect = CGRect(x: cropMinX, y: cropMinY, width: cropWidth, height: cropHeight)
    
    if let cropped = img.cropping(to: cropRect) {
        // Upscale cropped image 2x with high quality Lanczos for retina displays
        let scale = 2
        let outWidth = cropWidth * scale
        let outHeight = cropHeight * scale
        
        guard let outCtx = CGContext(
            data: nil,
            width: outWidth,
            height: outHeight,
            bitsPerComponent: 8,
            bytesPerRow: 0,
            space: colorSpace,
            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
        ) else { return }
        
        outCtx.interpolationQuality = .high
        outCtx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
        outCtx.fill(CGRect(x: 0, y: 0, width: outWidth, height: outHeight))
        outCtx.draw(cropped, in: CGRect(x: 0, y: 0, width: outWidth, height: outHeight))
        
        if let finalImg = outCtx.makeImage() {
            let outUrl = CFURLCreateWithFileSystemPath(nil, outputPath as CFString, .cfurlposixPathStyle, false)!
            let dest = CGImageDestinationCreateWithURL(outUrl, "public.jpeg" as CFString, 1, nil)!
            let options = [kCGImageDestinationLossyCompressionQuality: 0.95] as CFDictionary
            CGImageDestinationAddImage(dest, finalImg, options)
            CGImageDestinationFinalize(dest)
            print("Successfully processed \(outputPath) -> \(outWidth)x\(outHeight)")
        }
    }
}

let units = [
    ("public/projects/burj-quaid/units/1bhk-type1-527.jpg", "public/projects/burj-quaid/units/1bhk-type1-527.jpg"),
    ("public/projects/burj-quaid/units/1bhk-type2-871.jpg", "public/projects/burj-quaid/units/1bhk-type2-871.jpg"),
    ("public/projects/burj-quaid/units/2bhk-type1-1183.jpg", "public/projects/burj-quaid/units/2bhk-type1-1183.jpg"),
    ("public/projects/burj-quaid/units/2bhk-type2-1747.jpg", "public/projects/burj-quaid/units/2bhk-type2-1747.jpg"),
    ("public/projects/burj-quaid/units/3bhk-type1-1747.jpg", "public/projects/burj-quaid/units/3bhk-type1-1747.jpg"),
    ("public/projects/burj-quaid/units/3bed-penthouse-2442.jpg", "public/projects/burj-quaid/units/3bed-penthouse-2442.jpg"),
    ("public/projects/burj-quaid/units/4bed-penthouse-oncall.jpg", "public/projects/burj-quaid/units/4bed-penthouse-oncall.jpg")
]

for (inPath, outPath) in units {
    processUnitImage(inputPath: inPath, outputPath: outPath)
}
