const $ = document.querySelector.bind(document);
const gbLeft = $("#gb-left");
const gbUsed = $("#gb-used");
const minGb = $("#min-gb");
const maxGb = $("#max-gb");
const storageRange = $("#storage-range");

minGb.innerText = storageRange.min;
maxGb.innerText = storageRange.max;
const gbRange = storageRange.max - storageRange.min;

const gbChanged = (e) => {
    updateGb(e.target);
}

const updateGb = (inputRange) => {
    const value = inputRange.value;

    gbLeft.innerText = gbRange - value;
    gbUsed.innerText = value;
}

updateGb(storageRange);