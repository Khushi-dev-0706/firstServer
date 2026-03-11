function getBook() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Math Book");
        }, 2000);
    });

function getAuthor(book) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Author of " + book + " is John Doe");
        }, 1000);
    });
}
}
getBook()
    .then((book) => {
        console.log(book);
        return getAuthor(book);
    })
    .then((author) => {
        console.log(author);
    })
    .catch((error) => {
        console.log("Error:", error);
    })
    .finally(() => {
        console.log("All operations completed");
    });

    async function showBookDetails() {
        const book = await getBook();
        console.log(book);

        const author = await getAuthor(book);
        console.log(author);
    }

    showBookDetails();