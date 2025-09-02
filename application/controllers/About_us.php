<?php
defined('BASEPATH') or exit('No direct script access allowed');

class About_us extends CI_Controller
{
	public function index()
	{
		$data = [
			'pageTitle'       => 'About Us | TradGo Recharge & Bill Payment',
			'metaDescription' => 'Learn about TradGo – India\'s fastest mobile recharge and utility bill payment platform.',
			'metaKeywords'    => 'TradGo, About TradGo, recharge app, bill payment, company info',
			'metaOgImage'     => base_url('assets/image/og/about_us.png'),
		];

		// Load view with all data (including meta tags)
		$this->template->load('templates/header', 'about_us', $data);
	}


}
