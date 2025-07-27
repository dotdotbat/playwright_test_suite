let connections = [];
let outputHistory = [];

function addConnection(res) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    outputHistory.forEach(data => {
        res.write(`data: ${JSON.stringify(data)}\n\n`);
    });
    connections.push(res);
    res.on('close', () => {
        const index = connections.indexOf(res);
        if (index !== -1) connections.splice(index, 1);
    });
}

function close_connections_and_reset_state() {
    connections.forEach(connection => connection.end());
    connections = [];
    outputHistory = [];
    areTestsRunning = false;
}

function sendEventToAll(data) {
    const eventData = `data: ${JSON.stringify(data)}\n\n`;
    outputHistory.push(data);
    connections.forEach(connection => {
        try {
            connection.write(eventData);
        } catch (error) {
            console.error('Error writing to connection:', error)
            console.log("Destroying the connection:", connection)
            connection.destroy()
        }
    });
}

function handleConsoleOutput(data, type) {
    sendEventToAll({
        type: type,
        data: data.toString()
    });
}

module.exports = {
    sendEventToAll,
    close_connections_and_reset_state,
    addConnection,
    handleConsoleOutput,
}