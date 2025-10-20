from django.db import models


class Product(models.Model):
    name         = models.CharField(max_length=100)
    sku          = models.CharField(max_length=50, unique=True)
    category     = models.CharField(max_length=100)
    buying_price = models.DecimalField(max_digits=10, decimal_places=2)
    selling_price= models.DecimalField(max_digits=10, decimal_places=2)
    quantity     = models.PositiveIntegerField(default=0)
    reorder_level= models.PositiveIntegerField(default=5)
    supplier     = models.CharField(max_length=100, blank=True)
    description  = models.TextField(blank=True)
    image        = models.ImageField(upload_to="products/", blank=True)
    date_added   = models.DateTimeField(auto_now_add=True)
    last_updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Order(models.Model):
    order_id = models.CharField(max_length=100, unique=True)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.order_id}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.PROTECT)
    qty = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)  # Unit price at the time of order

    def __str__(self):
        return f"{self.qty} x {self.product.name} in Order {self.order.order_id}"

