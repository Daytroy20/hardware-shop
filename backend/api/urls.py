from django.urls import path
from .views import ProductListAPIView, OrderCreateView, RegisterView, LoginView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('products/', ProductListAPIView.as_view(), name='product-list'),
    path('orders/', OrderCreateView.as_view(), name='create-order'),  # ✅ New endpoint
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('register/', RegisterView.as_view()),  # ✅ New
    path('login/', LoginView.as_view()),
    
]
