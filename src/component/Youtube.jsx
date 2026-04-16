import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Youtube() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedVideo, setSelectedVideo] = useState(null);

    // Fallback image function using SVG data URI (no external requests)
    const getFallbackImage = (title, index) => {
        const colors = ['FF6B6B', '4ECDC4', '45B7D1', '96CEB4', 'FFEAA7', 'DDA0DD', '98D8C8', 'F7B731', 'E74C3C', '3498DB'];
        const color = colors[index % colors.length];
        const text = title ? title.charAt(0).toUpperCase() : 'V';
        
        return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180' viewBox='0 0 320 180'%3E%3Crect width='320' height='180' fill='%23${color}'/%3E%3Ctext x='50%25' y='50%25' font-size='48' text-anchor='middle' dy='.3em' fill='white' font-family='Arial'%3E${text}%3C/text%3E%3C/svg%3E`;
    };

    // Alternative fallback using a reliable CDN
    const getReliableThumbnail = (video) => {
        // Try to get YouTube thumbnail if available
        if (video.snippet?.thumbnails?.high?.url) {
            return video.snippet.thumbnails.high.url;
        }
        if (video.snippet?.thumbnails?.medium?.url) {
            return video.snippet.thumbnails.medium.url;
        }
        if (video.snippet?.thumbnails?.default?.url) {
            return video.snippet.thumbnails.default.url;
        }
        if (video.thumbnail) {
            return video.thumbnail;
        }
        
        // Generate reliable fallback (no external requests)
        return getFallbackImage(video.snippet?.title || video.title, videos.indexOf(video));
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const url = 'https://api.freeapi.app/api/v1/public/youtube/related/eLyISYdoVac?page=1&limit=10';
                const response = await axios.get(url);
                
                // Handle different response structures
                const videoData = response?.data?.data?.data || response?.data?.data || [];
                setVideos(videoData);
                setError(null);
            } catch (err) {
                setError(err.message);
                console.error('Error fetching videos:', err.message);
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, []);

    // Format duration helper
    const formatDuration = (duration) => {
        if (!duration) return 'N/A';
        const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
        const hours = (match[1] || '').replace('H', '');
        const minutes = (match[2] || '').replace('M', '');
        const seconds = (match[3] || '').replace('S', '');
        
        if (hours) {
            return `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        }
        return `${minutes}:${seconds.padStart(2, '0')}`;
    };

    // Format view count
    const formatViews = (views) => {
        if (!views) return 'No views';
        if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`;
        if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`;
        return `${views} views`;
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
        return `${Math.floor(diffDays / 365)} years ago`;
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-500 mx-auto"></div>
                    <p className="mt-4 text-gray-300 text-lg">Loading videos...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="bg-gray-800 rounded-lg shadow-xl p-8 max-w-md text-center">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Error Loading Videos</h2>
                    <p className="text-gray-400">{error}</p>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!videos || videos.length === 0) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-gray-500 text-6xl mb-4">🎬</div>
                    <h2 className="text-2xl font-bold text-white mb-2">No Videos Found</h2>
                    <p className="text-gray-400">Check back later for new content!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header */}
            <header className="bg-black bg-opacity-50 backdrop-blur-md sticky top-0 z-20 border-b border-gray-700">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center space-x-3">
                            <div className="bg-red-600 p-2 rounded-lg">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/>
                                    <path d="M9.545 15.568L9.545 8.432L15.818 12L9.545 15.568z" fill="white"/>
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">Video Gallery</h1>
                                <p className="text-gray-400 text-sm">Discover amazing content</p>
                            </div>
                        </div>
                        <div className="text-gray-400 text-sm">
                            {videos.length} videos available
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {/* Video Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {videos.map((video, index) => (
                        <div
                            key={video.id?.videoId || video.id || index}
                            className="group bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
                            onClick={() => setSelectedVideo(video)}
                        >
                            {/* Thumbnail */}
                            <div className="relative overflow-hidden bg-gray-900">
                                <img
                                    src={getReliableThumbnail(video)}
                                    alt={video.snippet?.title || video.title || 'Video thumbnail'}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                                    onError={(e) => {
                                        // If image fails to load, use fallback
                                        e.target.src = getFallbackImage(video.snippet?.title || video.title, index);
                                    }}
                                />
                                
                                {/* Duration Badge */}
                                {video.contentDetails?.duration && (
                                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
                                        {formatDuration(video.contentDetails.duration)}
                                    </div>
                                )}
                                
                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                                    <div className="transform scale-0 group-hover:scale-100 transition-transform duration-300">
                                        <div className="bg-red-600 rounded-full p-3">
                                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z"/>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Video Info */}
                            <div className="p-4">
                                <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                                    {video.snippet?.title || video.title || 'Untitled Video'}
                                </h3>
                                
                                <div className="space-y-1 text-sm text-gray-400">
                                    {/* Channel Name */}
                                    {video.snippet?.channelTitle && (
                                        <div className="flex items-center space-x-1">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                            </svg>
                                            <span>{video.snippet.channelTitle}</span>
                                        </div>
                                    )}
                                    
                                    {/* Views and Date */}
                                    <div className="flex items-center justify-between text-xs">
                                        {video.statistics?.viewCount && (
                                            <div className="flex items-center space-x-1">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                                </svg>
                                                <span>{formatViews(video.statistics.viewCount)}</span>
                                            </div>
                                        )}
                                        {video.snippet?.publishedAt && (
                                            <div className="flex items-center space-x-1">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/>
                                                </svg>
                                                <span>{formatDate(video.snippet.publishedAt)}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Description Preview */}
                                {video.snippet?.description && (
                                    <p className="text-gray-500 text-xs mt-2 line-clamp-2">
                                        {video.snippet.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Video Modal */}
            {selectedVideo && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedVideo(null)}
                >
                    <div 
                        className="relative bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedVideo(null)}
                            className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition-colors z-10"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Video Player */}
                        <div className="relative pt-[56.25%]">
                            <iframe
                                src={`https://www.youtube.com/embed/${selectedVideo.id?.videoId || selectedVideo.id}`}
                                title={selectedVideo.snippet?.title}
                                className="absolute top-0 left-0 w-full h-full rounded-t-xl"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>

                        {/* Video Details */}
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">
                                {selectedVideo.snippet?.title || selectedVideo.title}
                            </h2>
                            
                            <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
                                <div className="flex items-center space-x-4">
                                    {selectedVideo.snippet?.channelTitle && (
                                        <div className="flex items-center space-x-2 text-gray-300">
                                            <div className="bg-red-600 rounded-full w-10 h-10 flex items-center justify-center">
                                                <span className="text-white font-bold">
                                                    {selectedVideo.snippet.channelTitle.charAt(0)}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="font-semibold">{selectedVideo.snippet.channelTitle}</p>
                                                {selectedVideo.statistics?.subscriberCount && (
                                                    <p className="text-sm text-gray-400">
                                                        {formatViews(selectedVideo.statistics.subscriberCount)} subscribers
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                
                                <div className="flex gap-3">
                                    {selectedVideo.statistics?.likeCount && (
                                        <div className="flex items-center space-x-1 text-gray-400">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                                            </svg>
                                            <span>{formatViews(selectedVideo.statistics.likeCount)}</span>
                                        </div>
                                    )}
                                    {selectedVideo.statistics?.viewCount && (
                                        <div className="flex items-center space-x-1 text-gray-400">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                            </svg>
                                            <span>{formatViews(selectedVideo.statistics.viewCount)} views</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Description */}
                            {selectedVideo.snippet?.description && (
                                <div className="bg-gray-800 rounded-lg p-4 mt-4">
                                    <h3 className="text-white font-semibold mb-2">Description</h3>
                                    <p className="text-gray-300 text-sm whitespace-pre-wrap">
                                        {selectedVideo.snippet.description}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="bg-black bg-opacity-50 mt-12 py-6 border-t border-gray-800">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-gray-400 text-sm">
                        © 2024 Video Gallery | Powered by YouTube API
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                        Discover and enjoy amazing video content
                    </p>
                </div>
            </footer>
        </div>
    );
}