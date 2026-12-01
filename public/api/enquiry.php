<?php
// Wealth Bridge enquiry handler (PHP 7.4+). Receives the website enquiry form and emails it to the firm.
// Nothing is stored on the server. Configure the two constants below, or set the environment variables.
declare(strict_types=1);

const TO_EMAIL   = 'infowealthbridge@gmail.com';          // where enquiries are delivered
const FROM_EMAIL = 'website@thewealthbridge.in';          // must be an address on your domain for reliable delivery
const SITE_HOST  = 'thewealthbridge.in';

date_default_timezone_set('Asia/Kolkata');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function out(int $code, array $body): void { http_response_code($code); echo json_encode($body); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'Method not allowed.']);

// Same-site check: the browser sends Origin on POST; reject other sites.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $host = parse_url($origin, PHP_URL_HOST) ?: '';
  $self = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST) ?: '';
  if ($host !== SITE_HOST && $host !== 'www.' . SITE_HOST && $host !== $self) out(403, ['ok' => false, 'error' => 'Request not allowed.']);
}

// Rate limit: 5 enquiries per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$bucket = sys_get_temp_dir() . '/wb-enq-' . hash('sha256', $ip . date('YmdH'));
$count = is_file($bucket) ? (int) file_get_contents($bucket) : 0;
if ($count >= 5) out(429, ['ok' => false, 'error' => 'Too many enquiries from this connection. Please call +91 86677 53901.']);

$f = fn(string $k, int $max) => mb_substr(trim((string) ($_POST[$k] ?? '')), 0, $max);
$clean = fn(string $s) => preg_replace('/[\r\n]+/', ' ', $s); // no header injection

// Bots: honeypot filled, or submitted in under 3 seconds. Answer "ok" so they learn nothing.
$started = (int) ($_POST['started'] ?? 0);
if ($f('website', 200) !== '' || ($started > 0 && (microtime(true) * 1000 - $started) < 3000)) out(200, ['ok' => true]);

$name = $clean($f('name', 80));
$phone = preg_replace('/[^\d+]/', '', $f('phone', 20));
$email = $clean($f('email', 120));
$service = $clean($f('service', 40));
$dept = $clean($f('department', 80));
$year = $clean($f('year', 40));
$message = $f('message', 2000);
$page = $clean($f('page', 200));

$labels = ['it-notice' => 'Income tax notice', 'gst-notice' => 'GST notice', 'it-appeal' => 'Income tax appeal', 'gst-appeal' => 'GST appeal',
  'tribunal' => 'Tribunal matter (ITAT / GSTAT)', 'high-court' => 'High Court tax matter', 'itr' => 'Income tax return filing', 'gst' => 'GST registration or returns',
  'business' => 'Business registration or consulting', 'project-report' => 'Project report or bank finance', 'corporate' => 'Company / MCA compliance', 'other' => 'Something else'];
$allowed = array_keys($labels);
$errors = [];
if (mb_strlen($name) < 2) $errors[] = 'name';
if (!preg_match('/^(\+?91)?[6-9]\d{9}$/', $phone)) $errors[] = 'mobile number';
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if (!in_array($service, $allowed, true)) $errors[] = 'service';
if (mb_strlen($message) < 10) $errors[] = 'description';
if (($_POST['consent'] ?? '') !== 'yes') $errors[] = 'consent';
if ($errors) out(422, ['ok' => false, 'error' => 'Please check: ' . implode(', ', $errors) . '.']);

$body = "New website enquiry\n\n"
  . "Name: $name\nMobile: $phone\nEmail: " . ($email ?: '-') . "\nService: " . ($labels[$service] ?? $service) . "\nDepartment: " . ($dept ?: '-')
  . "\nAY / FY: " . ($year ?: '-') . "\nPage: $page\nReceived: " . date('d M Y, H:i') . " IST\n\nDescription:\n$message\n";
$headers = ['From: Wealth Bridge Website <' . FROM_EMAIL . '>', 'Content-Type: text/plain; charset=UTF-8', 'X-Mailer: Wealth Bridge'];
if ($email !== '') $headers[] = 'Reply-To: ' . $email;
$subject = '=?UTF-8?B?' . base64_encode('Enquiry: ' . ($labels[$service] ?? $service) . ", $name") . '?=';

if (!@mail(TO_EMAIL, $subject, $body, implode("\r\n", $headers))) out(502, ['ok' => false, 'error' => '']);

@file_put_contents($bucket, (string) ($count + 1));
out(200, ['ok' => true]);
