
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Customer


class RegisterSerializer(serializers.ModelSerializer):

    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField()

    class Meta:
        model = Customer
        fields = ['username', 'email', 'password', 'phone']

    def create(self, validated_data):
        username = validated_data.pop('username')
        email = validated_data.pop('email')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        customer = Customer.objects.create(
            user=user,
            **validated_data
        )

        return customer
