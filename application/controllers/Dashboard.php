<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Dashboard extends CI_Controller
{
    public function index()
    {
        $data = [
            'pageTitle'       => 'Dashboard | TradGo Recharge & Bill Payment',
            'metaDescription' => 'Access your TradGo dashboard for quick mobile recharges, bill payments, and cashback rewards all in one place.',
            'metaKeywords'    => 'TradGo, Dashboard, mobile recharge, bill payment, cashback',
            'metaOgImage'     => base_url('assets/image/og/dashboard.png'),
        ];

        // Load the dashboard view with meta tags
        $this->template->load('templates/header', 'dashboard', $data);
    }
}
