//without callback

const { get } = require("node:http");

function getBook(callback) {
    setTimeout(() => {
        callback("Math Book");
    }, 2000);
}

function getAuthor(book,callback) {
    setTimeout(() => {
        callback("Author of " + book + " is John Doe");
    }, 1000);
}

getBook(function(book) {
    console.log(book);
    getAuthor(book, function(author) {
        console.log(author);
    });
});