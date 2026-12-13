export function getInitialData() {
    const order = 'roygbv'.split('');
    const totalLength = order.length;
    let currentPosition = 0;
    return {
        order,
        totalLength,
        currentPosition,
    }
}