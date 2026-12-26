$('#generateQR').on('click', function() {
      
    let tableID = $('#selectTable').val();
    let slug = $('#QRresturant').val();
    localStorage.setItem('slug',slug);
   
    if (!tableID) {

        Swal.fire('Warning', 'Please select a restaurant table', 'warning');

        return;

    }

    let btn = $(this);

    btn.prop('disabled', true).text('Generating...');

    $.ajax({

        url: '/api/generateQRCode',

        type: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({
            tableID,
            slug
        }),

        success: function(res) {

            if (res.success) {

                Swal.fire('Success', res.message, 'success');
                btn.prop('disabled', false).text('Generate Qr Code');
                loadRestaurantQRCodes(slug);

            } else {

                Swal.fire('Error', res.message, 'error');

            }

        },

        error: function(xhr) {

            Swal.fire(
                'Error',
                xhr.responseJSON?.message || 'Unable to generate QR code',
                'error'
            );

        },

        complete: function() {

            btn.prop('disabled', false).text('Generate QR Code');

        }

    });

});

function loadRestaurantQRCodes(slug) {
     let getslug = slug
    $.ajax({

        url: '/api/getRestaurantQRCodes/'+getslug,

        type: 'GET',

        success: function(res) {

            let html = '';

            if (res.success && res.data.length > 0) {

                $.each(res.data, function(index, qr) {

                    let tableName = qr.table?.tableNumber || 'Restaurant Table';

                    html += `

                        <div class="col-md-4 mb-4">

                            <div class="card shadow-sm">

                                <div class="card-body text-center">

                                    <h5>${$('<div>').text(tableName).html()}</h5>

                                    <img src="${qr.qrImage}"
                                        class="img-fluid"
                                        style="width:200px;height:200px;">

                                    <p class="mt-2 text-muted">
                                        ${qr.status ? 'Active' : 'Inactive'}
                                    </p>

                                    <button class="btn btn-success btn-sm downloadQR"
                                        data-image="${qr.qrImage}"
                                        data-name="${tableName}">

                                        Download QR

                                    </button>

                                    <button class="btn btn-danger btn-sm deleteQR"
                                        data-id="${qr._id}">

                                        Delete

                                    </button>

                                </div>

                            </div>

                        </div>

                    `;

                });

            } 

            $('#qrContainer').html(html);

        }

    });

}
$(document).on('click', '.downloadQR', function() {

    let image = $(this).data('image');

    let name = $(this).data('name');

    let link = document.createElement('a');

    link.href = image;

    link.download = name + '-QRCode.png';

    link.click();

});

$(document).on('click', '.deleteQR', function() {

    let id = $(this).data('id');
    let slug = localStorage.getItem('slug');
    
     if(confirm('Do you want to delete?')){
           $.ajax({

                url: '/api/deleteQRCode',

                type: 'DELETE',
                data:{slug,id},
                success: function(res) {

                    if (res.success) {

                        Swal.fire('Deleted', res.message, 'success');

                        loadRestaurantQRCodes(slug);

                    }

                }

            });

     }

});

$('#selectTable').on('change', function () {
    let getResturant = $('.qrTable').data('id');
    alert(getResturant)
    $.ajax({

        url: '/api/getQRCodes/'+getResturant,

        type: 'GET',

        success: function(res) {

            let html = '';

            if (res.success && res.data.length > 0) {

                $.each(res.data, function(index, qr) {

                    let tableName = qr.table?.tableName + qr.table?.tableNumber || 'Restaurant Table';

                    html += `

                        <div class="col-md-4 mb-4">

                            <div class="card shadow-sm">

                                <div class="card-body text-center">

                                    <h5>${$('<div>').text(tableName).html()}</h5>

                                    <img src="${qr.qrImage}"
                                        class="img-fluid"
                                        style="width:200px;height:200px;">

                                    <p class="mt-2 text-muted">
                                        ${qr.status ? 'Active' : 'Inactive'}
                                    </p>

                                    <button class="btn btn-success btn-sm downloadQR"
                                        data-image="${qr.qrImage}"
                                        data-name="${tableName}">

                                        Download QR

                                    </button>

                                    <button class="btn btn-danger btn-sm deleteQR"
                                        data-id="${qr._id}">

                                        Delete

                                    </button>

                                </div>

                            </div>

                        </div>

                    `;

                });

            } else{
                 html = `
                    <div class="col-12 text-center">
                        <p>No QR codes generated yet.</p>
                    </div>
                `;
            }

            $('#qrContainer').html(html);

        }

    });
    
    
})
$(document).ready(function() {

   // loadRestaurantQRCodes();

});