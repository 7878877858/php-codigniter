<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Privacy_policy extends CI_Controller
{
	public function index()
	{
		$data = [
			'pageTitle'       => 'Privacy Policy | TradGo Recharge & Bill Payment',
			'metaDescription' => 'Read TradGo’s Privacy Policy to understand how we collect, use, and protect your personal data during mobile recharges, bill payments, and transactions.',
			'metaKeywords'    => 'TradGo Privacy Policy, data protection, user information security, recharge privacy, bill payment policy',
			'metaOgImage'     => base_url('assets/image/og/privacy_policy.png'),
		];

		$this->template->load('templates/header', 'privacy_policy', $data);
	}
}
