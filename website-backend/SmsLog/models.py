from django.db import models

class SmsLog(models.Model):
    reg_id = models.CharField(max_length=255, null=True, blank=True)
    sent_status = models.BooleanField(default=False)  # True if sent successfully
    timestamp = models.DateTimeField(auto_now_add=True)  # Automatically set the field to now when the object is first created

    def __str__(self):
        return f"Reg ID: {self.reg_id} - Sent: {self.sent_status} - Timestamp: {self.timestamp}"
