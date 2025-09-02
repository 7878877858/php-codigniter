<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Refund_policy extends CI_Controller
{
	public function index()
	{
		$data = [
			'pageTitle'       => 'Refund Policy | TradGo Recharge & Bill Payment',
			'metaDescription' => 'Read TradGo’s refund policy for mobile recharges, bill payments, and other transactions. Understand the terms of eligibility, timelines, and process.',
			'metaKeywords'    => 'TradGo refund policy, recharge refund, bill payment refund, transaction refund, refund process',
			'metaOgImage'     => base_url('assets/image/og/refund_policy.png'),
		];

		$this->template->load('templates/header', 'refund_policy', $data);
	}
}
