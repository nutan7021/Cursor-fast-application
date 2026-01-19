import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import random

JIOSAAVN_BASE_URL = 'https://saavn.sumit.co/api';

class SearchSongsView(APIView):
    def get(self, request, *args, **kwargs):
        query = request.query_params.get('query', None)
        if not query:
            return Response({'error': 'Query parameter is required.'}, status=status.HTTP_400_BAD_REQUEST)
        
        jiosaavn_url = f"{JIOSAAVN_BASE_URL}/search/songs?query={query}"
        try:
            response = requests.get(jiosaavn_url)
            response.raise_for_status() # Raise an exception for HTTP errors
            return Response(response.json(), status=status.HTTP_200_OK)
        except requests.exceptions.RequestException as e:
            return Response({'error': f'Error fetching from JioSaavn: {e}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class GetSongDetailsView(APIView):
    def get(self, request, *args, **kwargs):
        ids = request.query_params.get('ids', None)
        if not ids:
            return Response({'error': 'IDs parameter is required (comma-separated).'}, status=status.HTTP_400_BAD_REQUEST)
        
        jiosaavn_url = f"{JIOSAAVN_BASE_URL}/songs?ids={ids}"
        try:
            response = requests.get(jiosaavn_url)
            response.raise_for_status()
            return Response(response.json(), status=status.HTTP_200_OK)
        except requests.exceptions.RequestException as e:
            return Response({'error': f'Error fetching from JioSaavn: {e}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class GetAlbumDetailsView(APIView):
    def get(self, request, *args, **kwargs):
        album_id = request.query_params.get('id', None)
        if not album_id:
            return Response({'error': 'ID parameter is required.'}, status=status.HTTP_400_BAD_REQUEST)
        
        jiosaavn_url = f"{JIOSAAVN_BASE_URL}/albums?id={album_id}"
        try:
            response = requests.get(jiosaavn_url)
            response.raise_for_status()
            return Response(response.json(), status=status.HTTP_200_OK)
        except requests.exceptions.RequestException as e:
            return Response({'error': f'Error fetching from JioSaavn: {e}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class GetRandomSongIdsView(APIView):
    def get(self, request, *args, **kwargs):
        # Perform a broad search to get a pool of songs
        search_query = request.query_params.get('query', 'latest hits') # Default search query
        limit = int(request.query_params.get('limit', 20)) # Number of random IDs to return
        pool_size = int(request.query_params.get('pool_size', 50)) # How many results to fetch for the pool

        jiosaavn_search_url = f"{JIOSAAVN_BASE_URL}/search/songs?query={search_query}"
        try:
            response = requests.get(jiosaavn_search_url)
            response.raise_for_status()
            search_results = response.json()

            if search_results.get('data') and search_results['data'].get('results'):
                all_song_ids = [song['id'] for song in search_results['data']['results']]
                # Take a subset if pool_size is smaller than actual results
                selected_ids = random.sample(all_song_ids, min(len(all_song_ids), pool_size))
                # Return a random subset of IDs up to the limit
                final_ids = random.sample(selected_ids, min(len(selected_ids), limit))
                return Response({'ids': final_ids}, status=status.HTTP_200_OK)
            else:
                return Response({'error': 'No songs found for the given query.'}, status=status.HTTP_404_NOT_FOUND)

        except requests.exceptions.RequestException as e:
            return Response({'error': f'Error fetching songs from JioSaavn: {e}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
