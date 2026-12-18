import AVFoundation
import CoreGraphics
import ImageIO
import Foundation

let videoPath = "/Users/videoediting/.gemini/antigravity/brain/dba319ca-f3bf-4b2e-b3d2-ad243c0e6694/.user_uploaded/media_1795715060380_a931df4e.mp4"
let outputDir = "/Users/videoediting/Desktop/mbs_properties/scratch/video_frames"

try? FileManager.default.createDirectory(atPath: outputDir, withIntermediateDirectories: true)

let url = URL(fileURLWithPath: videoPath)
let asset = AVAsset(url: url)
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true

let durationSeconds = CMTimeGetSeconds(asset.duration)
print("Video duration: \(durationSeconds) seconds")

// Extract 10 evenly spaced frames
let count = 10
for i in 0..<count {
    let t = Double(i) * (durationSeconds / Double(count))
    let time = CMTime(seconds: t, preferredTimescale: 600)
    do {
        let imageRef = try generator.copyCGImage(at: time, actualTime: nil)
        let framePath = "\(outputDir)/frame_\(String(format: "%02d", i)).jpg"
        let destUrl = URL(fileURLWithPath: framePath) as CFURL
        if let destination = CGImageDestinationCreateWithURL(destUrl, kUTTypeJPEG, 1, nil) {
            CGImageDestinationAddImage(destination, imageRef, nil)
            CGImageDestinationFinalize(destination)
            print("Extracted frame at \(String(format: "%.1f", t))s -> \(framePath)")
        }
    } catch {
        print("Error extracting frame at \(t): \(error)")
    }
}
