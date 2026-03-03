from django.shortcuts import render
from rest_framework import generics
from .models import Post,Comment,Like
from .serializers import PostSerializer,CommentSerializer,LikeSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from rest_framework.permissions import IsAuthenticated

from django.contrib.auth.models import User

class PostCreateView(generics.ListCreateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    def perform_create(self, serializer):
        username = self.request.data.get("username")
        user = User.objects.get(username=username)
        serializer.save(user=user)


from django.contrib.auth.models import User

class CommentCreateView(generics.ListCreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer

    def perform_create(self, serializer):
        username = self.request.data.get("username")
        user = User.objects.get(username=username)

        serializer.save(user=user)


class LikeCreateView(generics.CreateAPIView):
    queryset = Like.objects.all()
    serializer_class = LikeSerializer

    def perform_create(self, serializer):
        username = self.request.data.get("username")
        user = User.objects.get(username=username)
        post = serializer.validated_data['post']

        Like.objects.get_or_create(user=user, post=post)



class PostDeleteView(generics.DestroyAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    def perform_destroy(self, instance):
        username = self.request.data.get("username")

        if instance.user.username != username:
            raise PermissionDenied("Not allowed")

        instance.delete()


class PostUpdateView(generics.UpdateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    def perform_update(self, serializer):
        post = self.get_object()

        username = self.request.data.get("username")

        if post.user.username != username:
            raise PermissionDenied("Not allowed")

        serializer.save()  



