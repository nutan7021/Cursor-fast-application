from django.urls import path
from .views import SearchSongsView, GetSongDetailsView, GetAlbumDetailsView, GetRandomSongIdsView

urlpatterns = [
    path('search-songs/', SearchSongsView.as_view(), name='search_songs'),
    path('get-song-details/', GetSongDetailsView.as_view(), name='get_song_details'),
    path('get-album-details/', GetAlbumDetailsView.as_view(), name='get_album_details'),
    path('get-random-song-ids/', GetRandomSongIdsView.as_view(), name='get_random_song_ids'),
]
