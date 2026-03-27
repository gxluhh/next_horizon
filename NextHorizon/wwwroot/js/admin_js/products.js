let activeProductId = null;
let activeActionType = null;

function getModal(id) {
    return bootstrap.Modal.getOrCreateInstance(document.getElementById(id));
}

function openActionModal(productId, type, productName) {
    activeProductId = productId;
    activeActionType = type;
    const modalTitle = document.getElementById('actionModalTitle');
    const modalMsg = document.getElementById('actionModalMessage');
    const modalIcon = document.getElementById('actionModalIcon');
    const rejectWrapper = document.getElementById('rejectionReasonWrapper');
    const approveWrapper = document.getElementById('approvalNoteWrapper');
    const confirmBtn = document.getElementById('confirmActionBtn');

    document.getElementById('reasonError').classList.add('d-none');
    document.getElementById('productActionReason').value = '';

    if (type === 'approve') {
        modalTitle.innerText = "Approve Product";
        modalMsg.innerHTML = `Confirm approval for <strong>"${productName}"</strong>.`;
        modalIcon.className = "modal-icon-circle bg-approve-light mx-auto";
        modalIcon.innerHTML = '<i class="bi bi-wallet2 fs-2"></i>';
        rejectWrapper.classList.add('d-none');
        approveWrapper.classList.remove('d-none');
        confirmBtn.className = "btn btn-success w-100 rounded-pill py-3 fw-bold";
    } else {
        modalTitle.innerText = "Decline Product";
        modalMsg.innerHTML = `Enter reason for declining <strong>"${productName}"</strong>.`;
        modalIcon.className = "modal-icon-circle bg-decline-light mx-auto";
        modalIcon.innerHTML = '<i class="bi bi-wallet2 fs-2"></i>';
        rejectWrapper.classList.remove('d-none');
        approveWrapper.classList.add('d-none');
        confirmBtn.className = "btn btn-danger w-100 rounded-pill py-3 fw-bold";
    }
    getModal('productActionModal').show();
}

document.getElementById('confirmActionBtn').onclick = function () {
    const reason = document.getElementById('productActionReason').value;
    if ((activeActionType === 'reject' || activeActionType === 'decline') && !reason.trim()) {
        document.getElementById('reasonError').classList.remove('d-none');
        document.getElementById('productActionReason').classList.add('border-danger');
        return;
    }
    getModal('productActionModal').hide();
    showToast(activeActionType === 'approve' ? 'bi-check-circle-fill text-success' : 'bi-x-circle-fill text-danger', `Success!`);
};

function showToast(icon, msg) {
    document.getElementById('financeToastIcon').className = `bi ${icon}`;
    document.getElementById('financeToastMessage').innerText = msg;
    bootstrap.Toast.getOrCreateInstance(document.getElementById('financeToast')).show();
}

function viewProductDetails(id) {
    const content = document.getElementById('productViewContent');
    const isKeyboard = (id == 1);

    content.innerHTML = `
        <div class="position-relative">
            <button class="btn-close position-absolute end-0 top-0 m-3 bg-white p-2 rounded-circle" data-bs-dismiss="modal" style="z-index:10"></button>
            <div class="img-container" style="height: 250px; overflow: hidden;">
                <img src="${isKeyboard ? 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600' : 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600'}" 
                     class="w-100 h-100" style="object-fit: cover;">
            </div>
            <div class="p-4 text-center">
                <h4 class="fw-bold mb-1">${isKeyboard ? 'Mechanical Keyboard K87' : 'Cotton Oversized Tee'}</h4>
                <span class="badge bg-dark rounded-pill px-3 py-2 mb-4 tiny uppercase">${isKeyboard ? 'Peripherals' : 'Apparel'}</span>
                
                <div class="row bg-light mx-0 py-4 rounded-4 text-start">
                    <div class="col-6 border-end ps-4">
                        <small class="text-muted tiny fw-bold uppercase d-block mb-1">Base Price</small>
                        <span class="fw-bold text-dark fs-5">₱${isKeyboard ? '3,450.00' : '850.00'}</span>
                        ${!isKeyboard ? '<small class="text-muted d-block tiny fw-bold uppercase mt-2 mb-1">Sale Price</small><span class="fw-bold text-danger fs-5">₱750.00</span>' : ''}
                    </div>
                    <div class="col-6 ps-4">
                        <small class="text-muted tiny fw-bold uppercase d-block mb-1">Stock</small>
                        <span class="fw-bold text-dark fs-5">${isKeyboard ? '25' : '100'} Items</span>
                        <small class="text-muted d-block tiny fw-bold uppercase mt-2 mb-1">SKU</small>
                        <span class="fw-bold text-dark">${isKeyboard ? 'KB-RGB-87' : 'AP-TS-OV'}</span>
                    </div>
                </div>
                <button class="btn btn-dark w-100 rounded-pill py-3 fw-bold mt-4" data-bs-dismiss="modal">Close Preview</button>
            </div>
        </div>`;
    getModal('productViewModal').show();
}