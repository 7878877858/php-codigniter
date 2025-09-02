<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Faqs extends CI_Controller
{
	public function index()
	{
		$data = [
			'pageTitle'       => 'FAQs | TradGo Recharge & Bill Payment',
			'metaDescription' => 'Find answers to frequently asked questions about TradGo services, mobile recharges, utility bill payments, cashback offers, and more.',
			'metaKeywords'    => 'TradGo FAQs, recharge help, bill payment questions, TradGo support, TradGo queries',
			'metaOgImage'     => base_url('assets/image/og/faqs.png'),
		];

		$this->template->load('templates/header', 'faqs', $data);
	}
}
