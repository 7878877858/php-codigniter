<?php
defined('BASEPATH') or exit('No direct script access allowed');
?>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- ========== Dynamic SEO meta ========== -->
  <title><?= html_escape($pageTitle ?? 'TradGo – Recharge & Bill Payment') ?></title>

  <?php if (!empty($metaDescription)): ?>
    <meta name="description" content="<?= html_escape($metaDescription) ?>">
  <?php endif; ?>

  <?php if (!empty($metaKeywords)): ?>
    <meta name="keywords" content="<?= html_escape($metaKeywords) ?>">
  <?php endif; ?>

  <?php if (!empty($metaOgImage)): ?>
    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="<?= html_escape($pageTitle) ?>">
    <meta property="og:description" content="<?= html_escape($metaDescription ?? '') ?>">
    <meta property="og:image" content="<?= html_escape($metaOgImage) ?>">
    <meta property="og:url" content="<?= current_url() ?>">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?= html_escape($pageTitle) ?>">
    <meta name="twitter:description" content="<?= html_escape($metaDescription ?? '') ?>">
    <meta name="twitter:image" content="<?= html_escape($metaOgImage) ?>">
  <?php endif; ?>

  <!-- ========== Assets ========== -->
  <link rel="shortcut icon" href="<?= base_url('assets/image/favicon.svg') ?>" type="image/x-icon">
  <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css') ?>">
  <link rel="stylesheet" href="<?= base_url('assets/css/snow_fall.css') ?>">
  <link rel="stylesheet" href="<?= base_url('assets/css/main.css') ?>">

</head>

<body class="position-relative">

  <?php include 'header_menu.php'; ?>
  <?php include 'side_menubar.php'; ?>

  <?php if (strtolower($this->uri->segment(1)) === 'dashboard'): ?>
    <section>
      <div class="d-none d-md-block qr_code animZoomIn">
        <div class="model">
          <img src="<?= base_url('assets/image/qr_code.svg'); ?>" alt="qr_code" class="qr_code_img">
          <div class="model_content">
            <p class="mb-0">Download App</p>

            <a href="https://play.google.com/store/apps/details?id=com.tradgo&hl=en_IN" target="_blank">
              <img src="<?= base_url('assets/image/play_store.png'); ?>" alt="play_store"
                style="margin-right: 10px; margin-left: 10px;">
            </a>

            <a href="https://apps.apple.com/in/app/tradgo-recharge-bill-payment/id6478166235" target="_blank">
              <img src="<?= base_url('assets/image/app_store.png'); ?>" alt="app_store">
            </a>
          </div>
        </div>
      </div>
    </section>
  <?php endif; ?>


  <div id="container">
    <?php echo $contents; ?>
  </div>

  <?php include 'footer.php'; ?>

  <!-- Font Awesome CSS -->
  <!-- <link rel="stylesheet" href="<?php echo base_url(); ?>/assets/css/fontawesome.min.css"> -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">

  <!-- Bootstrap JS and jQuery -->
  <script src="<?php echo base_url(); ?>/assets/js/jquery.min.js"></script>
  <script src="<?php echo base_url(); ?>/assets/js/bootstrap.bundle.min.js"></script>

  <!-- Custom JS -->
  <script src="<?php echo base_url(); ?>/assets/js/main.js"></script>
  <!-- Snow Fall -->

</body>

</html>