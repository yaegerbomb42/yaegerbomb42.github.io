# YouTube Clip Generator

A web application that automatically generates engaging clips from YouTube videos under 30 minutes in length. The application analyzes audio patterns and energy levels to identify the most interesting segments of the video.

## Features

- Process YouTube videos up to 30 minutes long
- Automatically detect engaging segments based on audio analysis
- Generate up to 5 of the most engaging clips
- Stream processing (no video storage required)
- Simple and intuitive web interface
- Responsive design for mobile and desktop

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd youtube-clipper
```

2. Create a virtual environment and activate it:
```bash
python -m venv venv
source venv/bin/activate  # On Windows, use: venv\Scripts\activate
```

3. Install the required dependencies:
```bash
pip install -r requirements.txt
```

## Usage

1. Start the Flask application:
```bash
python app.py
```

2. Open your web browser and navigate to:
```
http://localhost:5000
```

3. Enter a YouTube URL (video must be under 30 minutes)
4. Click "Generate Clips"
5. Wait for the processing to complete
6. Download your generated clips

## How It Works

1. **Video Processing**: The application uses yt-dlp to stream YouTube videos without downloading them entirely.

2. **Audio Analysis**: The audio is analyzed using multiple features:
   - Energy levels
   - Spectral centroids
   - Onset detection
   
3. **Clip Generation**: The most engaging segments are identified based on:
   - Audio intensity
   - Segment duration
   - Overall engagement score

## Technical Details

- Built with Flask (Python web framework)
- Uses yt-dlp for YouTube video streaming
- Implements moviepy for video processing
- Utilizes librosa for audio analysis
- Processes videos in memory to avoid storage issues

## Requirements

- Python 3.7+
- FFmpeg (for video processing)
- Internet connection
- Modern web browser

## Limitations

- Videos must be under 30 minutes in length
- Processing time varies based on video length
- Requires stable internet connection
- Some videos may be unavailable due to privacy settings

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## License

MIT License - feel free to use this project for personal or commercial purposes.
