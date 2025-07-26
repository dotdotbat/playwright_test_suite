module.exports = (err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).send('This is not the expected behavior. Please notify the QA engineer (Daniel).');
}