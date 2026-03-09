from django.shortcuts import render

from rest_framework import generics
from django.contrib.auth.models import User
from .serializers import RegisterSerializer,ProfileSerializer,FollowSerializer
from rest_framework.generics import RetrieveUpdateAPIView,CreateAPIView
from .models import Profile

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    
from django.contrib.auth import authenticate, login
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

class LoginView(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)

        if user:
            login(request, user)
            return Response({"message": "Login successful"})
        
        return Response(
            {"error": "Invalid credentials"},
            status=status.HTTP_400_BAD_REQUEST,
        )

class ProfileView(RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer

    def get_object(self):
        return Profile.objects.get(user=self.request.user)
    
from .models import Follow
class FollowUserView(CreateAPIView):
    queryset = Follow.objects.all()
    serializer_class = FollowSerializer
