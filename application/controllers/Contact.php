<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Contact extends CI_Controller
{
	public function index()
	{
		$data = [
			'pageTitle'       => 'Contact Us | TradGo Recharge & Bill Payment',
			'metaDescription' => 'Get in touch with TradGo for any support or inquiries related to mobile recharge, bill payment, and services.',
			'metaKeywords'    => 'TradGo contact, recharge support, bill payment help, TradGo customer service',
			'metaOgImage'     => base_url('assets/image/og/contact_us.png'),
		];

		$this->template->load('templates/header', 'contact', $data);
	}
}
