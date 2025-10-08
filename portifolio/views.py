from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request, 'home.html')

def about(request):
    return render(request, 'about.html')

# NEW VIEW for the projects page
def projects(request):
    return render(request, 'projects.html')

def experience(request):
    return render(request, 'experience.html')

def certifications(request):
    return render(request, 'certifications.html')

def contact(request):
    return render(request, 'contact.html')