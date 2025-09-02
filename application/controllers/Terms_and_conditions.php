<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Terms_and_conditions extends CI_Controller
{
	public function index()
	{
		$data = [
			'pageTitle'       => 'Terms & Conditions | TradGo Recharge & Bill Payment',
			'metaDescription' => 'Review the terms and conditions for using TradGo’s recharge and bill payment services. Know your rights, responsibilities, and policies.',
			'metaKeywords'    => 'TradGo terms, TradGo conditions, user agreement, recharge policy, bill payment terms',
			'metaOgImage'     => base_url('assets/image/og/terms_and_conditions.png'),
		];

		$this->template->load('templates/header', 'terms_and_conditions', $data);
	}
}
