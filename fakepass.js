//you shouldn't be here
//jk. Breaking the art for a second these passwords aren't easy. If you gotta use them here, use them.

const portPassword = 'nestofgoldeneggs';
const friendsPassword = 'opa20';
const herPassword = 'dragonangel17';
const interPassword = 'hurt';
const interUser = '11-09-22';
const vaultPassword = '196820171814';

const form = document.querySelector('#frontpage-form2');


if (form) {
    form.addEventListener('submit', function(event) {
        // stop reload
        event.preventDefault();

        const interVal = document.querySelector('#inter')?.value;
        const userVal = document.querySelector('#user')?.value;
        const herVal = document.querySelector('#her')?.value;
        const friendsVal = document.querySelector('#friends')?.value;
        const portVal = document.querySelector('#port')?.value;
        const vaultVal = document.querySelector('#vault')?.value;

        if (interVal === interPassword && userVal === interUser) {
            alert('You have seen far too much. Why bother');
            window.location.assign('internal2.html');
        } 
        else if (herVal === herPassword) {
            alert('No please this is the worst part. Please.');
            window.location.assign('HER2.html');
        } 
        else if (friendsVal === friendsPassword) {
            alert('Please, get out.');
            window.location.assign('oldfriends2.html');
        } 
        else if (portVal === portPassword) {
            alert('No going back');
            window.location.assign('portfolio2.html');
        } 
        else if (vaultVal === vaultPassword) {
            alert('Into the Vault');
            window.location.assign('innervault.html');
        }
    });
}

