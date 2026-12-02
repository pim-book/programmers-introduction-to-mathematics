if __name__ == "__main__":
    import json

    with open("all_stories.json") as infile:
        data = json.load(infile)

    allWords = set()
    for entry in data:
        allWords |= set(entry["words"])

    print("{} unique words in all the stories".format(len(allWords)))
    print("{} documents total".format(len(data)))
