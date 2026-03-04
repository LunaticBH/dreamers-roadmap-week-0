# scraper-python.py
# To run this script, paste `python scraper-python.py` in the terminal

import requests
from bs4 import BeautifulSoup
from datetime import datetime


def scrape():
    url = 'https://apnews.com/article/blizzard-weather-east-coast-a9955d3581a169426ecb0d5fc2941c23'
    response = requests.get(url)
    soup = BeautifulSoup(response.text, 'html.parser')
    print("TITLE: " + soup.find('h1').text)  # Print the headline of the article
    print("AUTHOR: " + soup.find('div', class_="Page-authors").find('a').text)  # Print the author of the article
        
    # Convert timestamp to readable date
    timestamp = int(soup.find('bsp-timestamp')['data-timestamp']) / 1000  # Convert to seconds
    date_obj = datetime.fromtimestamp(timestamp)
    print("ARTICLE UPDATED ON: " + date_obj.strftime("%B %d, %Y at %I:%M %p"))
    
    blizzard = False
    onomatopoeia = False
    the = False
    for word in soup.get_text().split():
        if word == "Blizzard" and not blizzard:
            print("Blizzard MENTIONED IN ARTICLE")
            blizzard = True
        if word == "Onomatopoeia" and not onomatopoeia:
            print("Onomatopoeia MENTIONED IN ARTICLE")
            onomatopoeia = True
        if word == "The" and not the:
            print("The MENTIONED IN ARTICLE")
            the = True
        
        if blizzard and onomatopoeia and the:
            break

if __name__ == '__main__':
    scrape()