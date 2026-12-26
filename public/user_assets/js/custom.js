$(document).ready(function () {

    viewslug();
    getResturant();
     $('#slug').trigger('input');


    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const browseBtn = document.getElementById('browseBtn');

    const previewContainer = $('#previewContainer');

    const modalElement = document.getElementById('filePreviewModal');
    const previewModal = new bootstrap.Modal(modalElement);

    let selectedFiles = [];

    let modalFileURL = null;


    // Browse files
    browseBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        fileInput.click();
    });


    // Click drop zone
    dropZone.addEventListener('click', function (e) {

        if (e.target.closest('#browseBtn')) return;

        fileInput.click();
    });


    // File selection
    fileInput.addEventListener('change', function () {

        if (this.files.length > 0) {
            handleFiles(this.files);
        }

        this.value = '';

    });


    // Drag over
    $(dropZone).on('dragover', function (e) {
        e.preventDefault();
        $(this).addClass('dragover');
    });


    // Drag leave
    $(dropZone).on('dragleave', function () {
        $(this).removeClass('dragover');
    });


    // Drop files
    $(dropZone).on('drop', function (e) {
        e.preventDefault();

        $(this).removeClass('dragover');

        handleFiles(e.originalEvent.dataTransfer.files);
    });


    // Process files
    function handleFiles(files) {

        let newFiles = [];

        $.each(files, function (index, file) {

            if (file.size > 5 * 1024 * 1024) {
                alert(file.name + ' exceeds the 5MB limit');
                return;
            }

            // Avoid duplicate files
            const exists = selectedFiles.some(f =>
                f.name === file.name &&
                f.size === file.size &&
                f.lastModified === file.lastModified
            );

            if (exists) return;

            selectedFiles.push(file);

            newFiles.push(file);

        });

        if (newFiles.length > 0) {

            refreshPreview();

            // Automatically open popup for newly selected file
            showPopupPreview(newFiles[0]);

        }

    }


    // Display preview cards
    function displayPreview(file, index) {

        let preview = '';

        const fileURL = URL.createObjectURL(file);

        if (file.type.startsWith('image/')) {

            preview = `
                <img src="${fileURL}"
                     class="preview-image"
                     alt="Image preview">
            `;

        } else if (file.type === 'application/pdf') {

            preview = `
                <iframe src="${fileURL}"
                        class="preview-image"
                        title="PDF preview">
                </iframe>
            `;

        } else {

            preview = `
                <div class="file-icon">
                    <i class="bi bi-file-earmark-text"></i>
                </div>
            `;

        }

        const fileSize = (file.size / 1024 / 1024).toFixed(2);

        const card = $(`
            <div class="col-md-4 col-sm-6">

                <div class="preview-card">

                    <div class="position-relative">

                        ${preview}

                        <button type="button"
                                class="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 remove-file"
                                data-index="${index}">
                            <i class="bi bi-x-lg"></i>
                        </button>

                    </div>

                    <div class="preview-details">

                        <h6 class="mb-1 text-truncate"
                            title="${$('<div>').text(file.name).html()}">
                            ${$('<div>').text(file.name).html()}
                        </h6>

                        <small class="text-muted">
                            ${fileSize} MB
                        </small>

                        <button type="button"
                                class="btn btn-sm btn-outline-primary mt-2 view-file w-100"
                                data-index="${index}">
                            View Preview
                        </button>

                    </div>

                </div>

            </div>
        `);

        card.data('fileURL', fileURL);

        previewContainer.append(card);

    }


    // Show popup preview
    function showPopupPreview(file) {

        // Release previous modal preview URL
        if (modalFileURL) {
            URL.revokeObjectURL(modalFileURL);
        }

        modalFileURL = URL.createObjectURL(file);

        let preview = '';

        if (file.type.startsWith('image/')) {

            preview = `
                <img src="${modalFileURL}"
                     alt="Image preview">
            `;

        } else if (file.type === 'application/pdf') {

            preview = `
                <iframe src="${modalFileURL}"
                        title="PDF preview">
                </iframe>
            `;

        } else {

            preview = `
                <i class="bi bi-file-earmark-text file-icon"></i>

                <p class="mt-3">
                    Preview is not available for this document type.
                </p>
            `;

        }

        $('#modalPreviewContent').html(preview);

        $('#modalFileName').text(file.name);

        $('#modalFileSize').text(
            (file.size / 1024 / 1024).toFixed(2) + ' MB'
        );

        previewModal.show();

    }


    // Release modal preview URL when closed
    $('#filePreviewModal').on('hidden.bs.modal', function () {

        $('#modalPreviewContent').empty();

        if (modalFileURL) {
            URL.revokeObjectURL(modalFileURL);
            modalFileURL = null;
        }

    });


    // View previously selected file
    $(document).on('click', '.view-file', function () {

        const index = $(this).data('index');

        showPopupPreview(selectedFiles[index]);

    });


    // Remove selected file
    $(document).on('click', '.remove-file', function () {

        const index = $(this).data('index');

        const card = $(this).closest('.col-md-4, .col-sm-6');

        URL.revokeObjectURL(card.data('fileURL'));

        selectedFiles.splice(index, 1);

        refreshPreview();

    });


    // Refresh previews after removal
    function refreshPreview() {

        previewContainer.empty();

        selectedFiles.forEach(function (file, index) {

            displayPreview(file, index);

        });

    }


    $('#Resturant').on('submit', function (e) {

        e.preventDefault();

        let formData = new FormData();


        let Slug = $('#Slug').val().trim().toLowerCase().split(/\s+/).join('');
        formData.append('ResturantName', $('#ResturantName').val());
        formData.append('Slug', Slug);
        formData.append('Description', $('#Description').val());
        formData.append('Address', $('#Address').val());
        formData.append('Email', $('#Email').val());
        formData.append('Contact', $('#Contact').val());
        formData.append('image', selectedFiles[0]);
        $('#btnSubmit').prop('disabled', true);
        $('#btnText').text('Please wait .......');
        $.ajax({

            url: '/api/saveResturant',
            type: 'POST',
            data: formData,
            contentType: false,
            processData: false,

            success: function (res) {
                console.log(res);
                $('#Resturant')[0].reset()
                swal({
                    type: 'success',
                    title: 'Success Message',
                    text: res.message
                })
                $('#btnSubmit').prop('disabled', false);
                $('#btnText').text('Save Resturant');

            },

            error: function (xhr) {
                console.log(xhr.responseText);
                swal({
                    type: 'error',
                    title: 'Failed',
                    text: xhr.responseJSON.message
                })
            }

        });

    });

});



$('#generatePassword').on('click', function () {

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!';

    const passwordLength = 12;

    const randomValues = new Uint32Array(passwordLength);

    crypto.getRandomValues(randomValues);

    let password = '';

    for (let i = 0; i < passwordLength; i++) {

        password += chars[randomValues[i] % chars.length];

    }

    $('#password').val(password);

});
$('#copyPassword').on('click', async function () {

    const password = $('#password').val();

    if (!password) {
        alert('Generate a password first');
        return;
    }

    await navigator.clipboard.writeText(password);

    $(this).html('<i class="bi bi-check"></i>');

});

$('#membership').on('submit', function (e) {
    e.preventDefault();
    let name = $('#membername').val();
    let role = $('#role').val();
    let email = $('#email').val();
    let phone = $('#phone').val();
    let password = $('#password').val();

    $.ajax({
        url: "/api/saveResturantMembers",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify({ name, role, email, phone, password }),
        success: function (res) {
            console.log(res.User + "\n" + res.ResturantMember)
            swal({
                type: 'success',
                title: 'Success Message',
                text: res.message
            })
        },
        error: function (xhr) {
            console.log(xhr.responseJSON.message);
            swal({
                type: 'error',
                title: 'Failed',
                text: xhr.responseJSON.message
            })
        }
    })
})

$('#tableNumber').on('input', function () {
    let text = $('#slug').val();
    $('#tableName').val(text + '-Table');
    
})

$('#saveTable').on('submit', function (e) {
    e.preventDefault();
    let slug = $('#slug').val();
    let tableNumber = $('#tableNumber').val();
    let tableCapcity = $('#tableCapacity').val();
    let tableName = $('#tableName').val();

    $.ajax({
        url: "/api/saveTables",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify({ slug, tableNumber, tableCapcity, tableName }),
        success: function (res) {
            $('#slug').val('');
            $('#tableNumber').val('');
            $('#tableCapacity').val('');
            $('#tableName').val('');
            swal({
                type: 'success',
                title: 'Success Message',
                text: res.message
            })


        },
        error: function (xhr) {
            swal({
                type: 'error',
                title: 'Failed',
                text: xhr.responseJSON.message
            })
        }

    })


})

$(document).ready(function () {

    $('#image').on('change', function (e) {

        const file = e.target.files[0];

        if (file) {

            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image');
                $(this).val('');
                return;
            }

            const reader = new FileReader();

            reader.onload = function (event) {

                $('#previewImage').attr('src', event.target.result);

                const modal = new bootstrap.Modal(
                    document.getElementById('imagePreviewModal')
                );

                modal.show();
            };

            reader.readAsDataURL(file);
        }

    });

});

$('#ResturantCategory').on('submit', function (e) {
    e.preventDefault();
    let formdata = new FormData();
    const file = $('#image')[0].files[0];
    formdata.append('slug', $('#slug').val());
    formdata.append('resturantCategory', $('#categoryName').val());
    formdata.append('resturantDescription', $('#resturantDescription').val());
    formdata.append('image', file);
    $('#btnsubmit').prop('disabled', true);
    $('#btnText').text('Please wait...');
    $.ajax({
        url: "/api/resturantCategory",
        type: "POST",
        data: formdata,
        contentType: false,
        processData: false,
        success: function (res) {
            if (res.success) {
                $('ResturantCategory')[0].reset()
                swal({
                    type: 'success',
                    title: 'Success Message',
                    text: res.message
                })

                $('#btnSubmit').prop('disabled', true);
                $('#btnText').text('save Category');
            }
        },
        error: function (xhr) {
            swal({
                type: 'error',
                title: 'Faild Process',
                text: xhr.responseJSON.message
            })
        }

    })
})

function getallCategories() {
    $.ajax({

        url: "/api/viewCategory",
        type: "GET",
        success: function (res) {
            if (res.success) {

                let html = '';
                if (res.data.length == 0) {
                    html = `
                        <tr>
                            <td colspan="7" class="text-center">
                                No restaurants found
                            </td>
                        </tr>
                    `;
                } else {
                    $.each(res.data, function (index, cat) {

                        html += `
                            
                                         <tr>
                                           <td>${index + 1}</td>
                                           <td>${cat.name}</td>
                                           <td>${cat.slug}</td>
                                             <td>${cat.description}</td>
                                             <td><img src='${cat.image}'></td>
                                              <td>
                                              <a class='btn btn-primary text-white' ><i class='fa fa-pencil'></i> Edit</a>
                                              <a href='' class='btn btn-danger text-white ><i class='fa fa-trash'></i> Delete</a>
                                              </td>
                                      </tr>    
                            
                            `;
                    })
                }
                $('#displat_category').html(html);
            }

        }

    })

}
function viewslug() {

    $.ajax({
        url: "/api/viewResturant",
        type: "GET",
        success: function (res) {
            if (res.success) {
                let html = '';
                $.each(res.data, function (index, rest) {
                    html += ` <option value='${rest.slug}'>${rest.slug}</option>`
                })
                $('#select_resturant').html(html);
                $('#select_resturant').trigger('change');
            }
            console.log(res.data)
        },
        error: function (err) {
            console.log(err.message)
        }
    })
}


$('#select_resturant').on('change', function () {
    let getResturant = $(this).val()
    $.ajax({

        url: "/api/viewCategory/" + getResturant,
        type: "GET",
        success: function (res) {
            if (res.success) {

                let html = '';
                if (res.data.length == 0) {
                    html = `
                        <tr>
                            <td colspan="7" class="text-center">
                                No restaurants found
                            </td>
                        </tr>
                    `;
                } else {
                    $.each(res.data, function (index, cat) {

                        html += `
                            
                                         <tr>
                                           <td>${index + 1}</td>
                                           <td>${cat.name}</td>
                                           <td>${cat.slug}</td>
                                             <td>${cat.description}</td>
                                             <td><img src='${cat.image}'></td>
                                              <td>
                                              <a class='btn btn-primary text-white' ><i class='fa fa-pencil'></i> Edit</a>
                                              <a  class='btn btn-danger text-white deleteCategory' data-id='${cat._id}'><i class='fa fa-trash'></i> Delete</a>
                                              </td>
                                      </tr>    
                            
                            `;
                    })
                }
                $('#displat_category').html(html);
            }

            console.log(res.data)
        }

    })

});

$(document).on('click', '.deleteCategory', function (e) {
    e.preventDefault();
    let id = $(this).data('id');
    alert(id)
    if (confirm('Are you sure you want to delete this category?')) {
        $.ajax({
            url: "/api/deleteCategory/" + id,
            type: "DELETE",
            success: function (res) {
                if (res.success) {
                    $('#select_resturant').trigger('change')
                    swal({
                        type: 'success',
                        title: 'Success Message',
                        text: res.message
                    })
                }
            },
            error: function (err) {
                console.log(err)
                alert('Unable to delete category');
            }
        })
    }
})

function getResturant() {
    $.ajax({
        url: "/api/viewResturant",
        type: "GET",
        success: function (res) {
            if (res.success) {
                let html = '';
                $.each(res.data, function (index, rest) {
                    html += ` <option class='get_rest_id' data-id='${rest._id}' value='${rest.slug}'>${rest.name}</option>`
                })
                $('#resturant').html(html);
                $('#QRresturant').html(html);
                $('#select_resturant_product').html(html)
                $('#resturant').trigger('change');
                $('#QRresturant').trigger('change');
                $('#select_resturant_product').trigger('change')
            }

        },
        error: function (err) {
            console.log(err.message)
        }
    })
}
$('#select_resturant_product').on('change', function () {
    let getslug = $(this).val();
    let restID = $(this).find(':selected').data('id');
    $.ajax({
        url: "/api/getFoodProduct",
        type: "GET",
        data: { getslug, restID },
        success: function (res) {
            if (res.success) {

                let html = '';
                if (res.product.length == 0) {
                    html = `
                        <tr>
                            <td colspan="7" class="text-center">
                                No product found
                            </td>
                        </tr>
                    `;
                } else {
                    $.each(res.product, function (index, product) {



                        html += `
                            

                                         <tr id='product_${product._id}'>
                                           <td>${index + 1}</td>
                                           <td>${product.category ? product.category.name : 'No category'}</td>
                                           <td>${product.name}</td>
                                             <td>₦${Number(product.price).toLocaleString('en-NG')}</td>
                                             <td>
                                             <button class='btn btn-secondary btn-sm variant'  data-resturant='${product.restaurant}' data-category='${product.category?._id || ''}' data-id='${product._id}'>
                                             Add Variant</button>
                                             </td>
                                             <td>
                                                   <button class="btn btn-info btn-sm productAddon"
                                                    data-id="${product._id}"
                                                    data-name="${product.name}" data-resturant='${product.restaurant}'>
                                                    Add-ons
                                                </button>
                                             
                                             </td>
                                              <td>
                                              <a class='btn btn-primary text-white editProduct' data-toggle="modal" data-target="#loginModal" data-id='${product._id}' id="editProductModal" ><i class='fa fa-pencil'></i> Edit</a>
                                              <a  class='btn btn-danger text-white deleteProduct' data-id='${product._id}'><i class='fa fa-trash'></i> Delete</a>
                                              </td>
                                      </tr>    
                            
                            `;


                    })
                }
                $('#display_product').html(html);
            }
        },
        error: function (err) {
            console.log(err.message);
        }
    })
})
$('#resturant').on('change', function () {
    let getResturant = $(this).val();
    $.ajax({
        url: "/api/viewCategory/" + getResturant,
        type: "GET",
        success: function (res) {
            if (res.success) {
                let html = '';
                $.each(res.data, function (index, cat) {
                    html += ` <option value='${cat.name}'>${cat.name}</option>`
                })
                $('#category').html(html);
                //  $('#resturant').trigger('change');
                console.log(res.data);
            }
        },
        error: function (err) {
            console.log(err.message);
        }
    })

})

$('#QRresturant').on('change', function () {
    let getResturant = $(this).val();
    $.ajax({
        url: "/api/viewResturantTable/" + getResturant,
        type: "GET",
        success: function (res) {
            if (res.success) {
                let html = '';
                $.each(res.data, function (index, table) {
                    html += ` <option class='qrTable' data-id='${table.restaurant}' value='${table._id}'>${table.tableName + table.tableNumber}</option>`
                })
                $('#selectTable').html(html);
                $('#selectTable').trigger('change');
                console.log(res.data);
            }
        },
        error: function (err) {
            console.log(err.message);
        }
    })

})
$('#food').on('submit', function (e) {
    e.preventDefault();
    let formData = new FormData();
    const file = $('#image')[0].files[0];
    formData.append('resturant', $('#resturant').val());
    formData.append('category', $('#category').val());
    formData.append('foodName', $('#foodName').val());
    formData.append('description', $('#description').val());
    formData.append('price', $('#price').val());
    formData.append('variant', $('#variant').val());
    formData.append('image', file);
    // Disable button and display loader
    $('#btnsubmit').prop('disabled', true);
    $('#btnText').text('Please wait...');
    $('#btnLoader').removeClass('d-none');

    $.ajax({
        url: "/api/saveFoodProduct",
        type: "POST",
        data: formData,
        contentType: false,
        processData: false,
        success: function (res) {
            if (res.success) {

                swal({
                    type: 'success',
                    title: 'Success Message',
                    text: res.message
                })
                $('#btnsubmit').prop('disabled', false);
                $('#btnText').text('Save Food');
                $('#food')[0].reset();
            }
        },
        error: function (xhr) {
            swal({
                type: 'error',
                title: 'Faild Process',
                text: xhr.responseJSON.message
            })
            $('#btnsubmit').prop('disabled', false);
            $('#btnText').text('Save Food');
        }

    })

});

$(document).on('click', '.editProduct', function (e) {

    e.preventDefault();

    let productID = $(this).data('id');
    $.ajax({
        url: "/api/getSingle_foodProduct/" + productID,
        type: "GET",
        success: function (res) {
            if (res.success) {
                let html = "";

                html += `<option value="${res.data.category ? res.data.category.name : "No category"}" selected>${res.data.category ? res.data.category.name : "No category found"}</option>`;
                let product_html = `
                            <option value="true" ${res.data.availability === true ? 'selected' : ''}>
                                Product Available
                            </option>
                            <option value="false" ${res.data.availability === false ? 'selected' : ''}>
                                Product Unavailable
                            </option>
                        `;

                $('#productID').val(res.data._id);
                $('#editName').val(res.data.name);
                $('#editDescription').val(res.data.description);
                $('#editPrice').val(res.data.price);
                $('#editCategory').html(html);
                $('#editavailability').html(product_html);
            }
        },
        error: function (err) {
            console.log(err.responseJSON.message);
        }
    })


});

$('#editProductForm').on('submit', function (e) {
    e.preventDefault();
    let productID = $('#productID').val();
    let name = $('#editName').val();
    let description = $('#editDescription').val();
    let price = $('#editPrice').val();
    let category = $('#editCategory').val();
    let availability = $('#editavailability').val();
    alert(availability);
    $('#btnsubmit').prop('disabled', true);
    $('#btnText').text(' Editing...........');
    $.ajax({
        url: "/api/editSingle_FoodProduct",
        type: "PUT",
        contentType: "application/json",
        data: JSON.stringify({ productID, name, description, price, category, availability }),
        success: function (res) {
            if (res.success) {
                swal({
                    type: 'success',
                    title: 'Success Message',
                    text: res.message
                })
                //location.reload();
                $('#select_resturant_product').trigger('change')
                $('#btnsubmit').prop('disabled', false);
                $('#btnText').text('Save Food');

            }
        },
        error: function (xhr) {
            swal({
                type: 'error',
                title: 'Fail Message',
                text: xhr.responseJSON.message
            })
        }
    })


})

$(document).on('click', '.deleteProduct', function (e) {
    e.preventDefault();
    let productId = $(this).data('id');
    if (confirm('Are you sure you want to delete this Product?')) {
        $.ajax({
            url: "/api/deleteFood_Product/" + productId,
            type: "DELETE",
            success: function (res) {
                $('#select_resturant_product').trigger('change')
                swal({
                    type: 'success',
                    title: 'Success Message',
                    text: res.message
                })
            },
            error: function (xhr) {
                swal({
                    type: 'error',
                    title: 'Fail Message',
                    text: xhr.responseJSON.message
                })
            }
        })
    }

})

$(document).on('click', '.editRestaurant', function () {
    let ID = $(this).data('id');
    let Rname = $('#Rname').val();
    let Rslug = $('#Rslug').val();
    let Remail = $('#Remail').val();
    let Rphone = $('#Rphone').val();
    let Rdesc = $('#Rdescription').val();
    $('#ResturantID').val(ID);
    $('#editName').val(Rname);
    $('#editSlug').val(Rslug);
    $('#editEmail').val(Remail);
    $('#editPhone').val(Rphone);
    $('#editDesc').val(Rdesc);
})

$('#editResturant').on('submit', function (e) {
    e.preventDefault();

    let ResturantID = $('#ResturantID').val();
    let Name = $('#editName').val();
    let Slug = $('#editSlug').val();
    let Email = $('#editEmail').val();
    let Phone = $('#editPhone').val();
    let Desc = $('#editDesc').val();

    $('#btnsubmit').prop('disabled', true);
    $('#btnText').text(' Editing...........');

    $.ajax({
        url: "/api/editResturant",
        type: "PUT",
        contentType: "application/json",
        data: JSON.stringify({ ResturantID, Name, Slug, Email, Phone, Desc }),
        success: function (res) {
            if (res.success) {
                swal({
                    type: 'success',
                    title: 'Success Message',
                    text: res.message
                })

                $('#btnsubmit').prop('disabled', false);
                $('#btnText').text('Edit Resturant');
            }
        },
        error: function (xhr) {
            swal({
                type: 'error',
                title: 'Fail Message',
                text: xhr.responseJSON.message
            })
        }
    })
})
$(document).on('click', '.variant', function (e) {
    e.preventDefault();
    let resturantId = $(this).data('resturant');
    let categoryId = $(this).data('category');
    let productID = $(this).data('id');
    let existingRow = $('#variant_' + productID);

    // Remove the row if it already exists
    if (existingRow.length) {
        existingRow.remove();
        return;
    }
    let html = `
        <tr id="variant_${productID}">
            <td colspan="6">

                <div class="row p-3 bg-light">

                    <div class="col-md-4">
                        <label>Variant Name</label>
                        <input type="text"
                            class="form-control"
                            id="variantName_${productID}"
                            placeholder="Small, Medium, Large">
                    </div>

                    <div class="col-md-4">
                        <label>Variant Price</label>
                        <input type="number"
                            class="form-control"
                            id="variantPrice_${productID}"
                            placeholder="Enter price">
                            <input type='hidden' value='${categoryId}' id='variantCategory'>
                            <input type='hidden' value='${resturantId}' id='variantResturant'>
                    </div>

                    <div class="col-md-4 mt-4">
                        <button id='btnsubmit' class="btn btn-success saveVariant"
                            data-id="${productID}">
                           <span id='btnText'> Save Variant</span>
                        </button>

                        <button class="btn btn-danger closeVariant"
                            data-id="${productID}">
                            Cancel
                        </button>
                    </div>

                </div>

            </td>
        </tr>
    `;

    $('#product_' + productID).after(html);

})
$(document).on('click', '.closeVariant', function () {

    let productID = $(this).data('id');

    $('#variant_' + productID).remove();

});

$(document).on('click', '.saveVariant', function () {

    let productID = $(this).data('id');
    let categoryID = $('#variantCategory').val()
    let resturantID = $('#variantResturant').val();
    let name = $('#variantName_' + productID).val().trim();
    let price = $('#variantPrice_' + productID).val();
    $('#btnsubmit').prop('disabled', true);
    $('#btnText').text(' saving...........');
    if (!name || !price || Number(price) <= 0) {
        alert('Please enter variant name and price');
        return;
    }

    $.ajax({
        url: '/api/addProductVariant',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            product: productID,
            category: categoryID,
            resturant: resturantID,
            name: name,
            price: Number(price)
        }),

        success: function (res) {

            if (res.success) {


                $('#variant_' + productID).remove();
                $('#btnsubmit').prop('disabled', false);
                $('#btnText').text('Save Variant');
                swal({
                    type: "success",
                    title: "Success Message",
                    text: res.message
                })

            }

        },
        error: function (xhr) {

            swal({
                type: "error",
                title: "error Message",
                text: xhr.responseJSON.message
            })

        }
    });

});

$(document).on('click', '.productAddon', function (e) {

    e.preventDefault();

    let productID = $(this).data('id');
    let productName = $(this).data('name');
    let resturantID = $(this).data('resturant');

    $('#addonProductID').val(productID);
    $('#addonResturantID').val(resturantID)
    $('#addonProductName').text(productName);

    $('#addonForm')[0].reset();

    $('#addonModal').modal('show');

    loadProductAddons(productID);

});


function loadProductAddons(productID) {

    $.ajax({

        url: '/api/getProductAddons/' + productID,

        type: 'GET',

        success: function (res) {

            let html = '';

            if (res.success && res.data.length > 0) {

                $.each(res.data, function (index, addon) {

                    html += `

                        <tr>

                            <td>${index + 1}</td>

                            <td>${$('<div>').text(addon.groupName).html()}</td>

                            <td>${$('<div>').text(addon.name).html()}</td>

                            <td>₦${Number(addon.price).toLocaleString('en-NG')}</td>

                            <td>${addon.isRequired ? 'Required' : 'Optional'}</td>

                            <td>${addon.maxSelection === 0 ? 'Unlimited' : addon.maxSelection}</td>

                            <td>

                                <button class="btn btn-primary btn-sm editAddon"
                                    data-id="${addon._id}" data-resturant='${addon.resturant}'>
                                    Edit
                                </button>

                                <button class="btn btn-danger btn-sm deleteAddon"
                                    data-id="${addon._id}">
                                    Delete
                                </button>

                            </td>

                        </tr>

                    `;

                });

            } else {

                html = `
                    <tr>
                        <td colspan="7" class="text-center">
                            No add-ons available
                        </td>
                    </tr>
                `;

            }

            $('#addonTable').html(html);

        }

    });

}

$('#addonForm').on('submit', function (e) {

    e.preventDefault();

    let productID = $('#addonProductID').val();
    let resturantID = $('#addonResturantID').val();

    let name = $('#addonName').val().trim();
    let groupName = $('#addonGroup').val();
    let isRequired = $('#isRequired').is(':checked');
    let maxSelection = Number($('#maxSelection').val())
    let price = $('#addonPrice').val();

    let description = $('#addonDescription').val().trim();

    if (!name || price === '' || Number(price) < 0) {
        alert('Please enter a valid add-on name and price');
        return;
    }

    $('#saveAddon')
        .prop('disabled', true)
        .text('Saving...');
    let addonID = $('#editAddonID').val();
    let url = addonID
        ? '/api/updateProductAddon/' + addonID
        : '/api/addProductAddon';

    let method = addonID ? 'PUT' : 'POST';



    $.ajax({

        url: url,
        type: method,
        contentType: 'application/json',

        data: JSON.stringify({
            product: productID,
            resturant: resturantID,
            groupName: groupName,
            name: name,
            price: Number(price),
            description: description,
            isRequired: isRequired,
            maxSelection: maxSelection
        }),

        success: function (res) {

            if (res.success) {

                $('#addonForm')[0].reset();
                $('#editAddonID').val('');

                $('#saveAddon').text('Add Add-on');

                loadProductAddons(productID);

                swal({
                    type: "success",
                    title: "Success",
                    text: res.message
                })

            } else {

                alert(res.message);

            }

        },

        error: function (xhr) {

            let message = xhr.responseJSON?.message || 'Unable to save add-on';

            alert(message);

        },

        complete: function () {

            $('#saveAddon')
                .prop('disabled', false)
                .text('Add Add-on');

        }

    });

});

$(document).on('click', '.editAddon', function () {

    let addonID = $(this).data('id');
    let productID = $('#addonProductID').val();

    $.ajax({

        url: '/api/getProductAddons/' + productID,

        type: 'GET',

        success: function (res) {

            let addon = res.data.find(item => item._id === addonID);

            if (!addon) return;

            $('#editAddonID').val(addon._id);

            $('#addonGroup').val(addon.groupName);

            $('#addonName').val(addon.name);

            $('#addonPrice').val(addon.price);

            $('#addonDescription').val(addon.description);

            $('#isRequired').prop('checked', addon.isRequired);

            $('#maxSelection').val(addon.maxSelection);

            $('#saveAddon').text('Update Add-on');

        }



    });
    //  $('#editAddonID').val(addonID);

});

$(document).on('click', '.deleteAddon', function () {

    let addonID = $(this).data('id');

    let productID = $('#addonProductID').val();

    if (!confirm('Are you sure you want to delete this add-on?')) {
        return;
    }

    $.ajax({

        url: '/api/deleteProductAddon/' + addonID,
        type: 'DELETE',

        success: function (res) {

            if (res.success) {

                loadProductAddons(productID);
                swal({
                    type: "success",
                    title: "Success",
                    text: res.message
                })


            }

        },

        error: function (xhr) {

            swal({
                type: "error",
                title: "Error",
                text: xhr.responseJSON.message
            })

        }

    });

});
