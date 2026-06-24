const heading = document.createElement('h1');
const helloWorldText = document.createTextNode('Hello, World! from JS');
const a = document.createElement('h2');
a.innerHTML = 'Lets Have a fun with react';
document.body.appendChild(a);
heading.appendChild(helloWorldText);
const root = document.getElementById('root');
// root.appendChild(heading);
const newRoot = React.createElement('div', {
    id: 'testdiv',
    alt: 'no'
}, React.createElement('input', {
    id: 'input1'
}));
function getOtherList() {
    return [
        React.createElement('li', {}, 'Test 1'),
        React.createElement('li', {}, 'Test 2'),
        React.createElement('li', {}, 'Test 3')
    ];
}
const newDivNested = React.createElement('div', {
    id: 'divlist'
}, getOtherList());
const reactDOMObj = ReactDOM.createRoot(document.getElementById('root'));
reactDOMObj.render(newRoot);
setTimeout(()=>{
    reactDOMObj.render(newDivNested);
}, 800);

//# sourceMappingURL=namaste-react-parth.6bd02f5a.js.map
