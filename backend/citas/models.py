from django.db import models

class Cita(models.Model):
    paciente = models.CharField(max_length=100)
    fecha = models.DateField()
    medico = models.CharField(max_length=100)

    def __str__(self):
        return self.paciente