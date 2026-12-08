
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
    def validate_username(self,value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username already exists")
        return value
    def validate_email(self,value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                "Email already exists"
            )
        return value
    def validate_phone(self,value):
        if not value.isdigit() or len(value)!=10:
            raise serializers.ValidationError(
                "enter a valid 10 digit phone number"
            )
        return value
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

class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):

        username = data.get('username')
        password = data.get('password')

        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            raise serializers.ValidationError(
                "Invalid username or password"
            )

        if not user.check_password(password):
            raise serializers.ValidationError(
                "Invalid username or password"
            )

        data['user'] = user

        return data
