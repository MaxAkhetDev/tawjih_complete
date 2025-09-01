<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Nouveau Message - Tawjih Ba3d Lbac</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f4f4f4;
        }
        .container {
            background-color: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #007bff;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            color: #007bff;
            margin: 0;
            font-size: 24px;
        }
        .message-info {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            border-left: 4px solid #007bff;
        }
        .sender-info {
            margin-bottom: 15px;
        }
        .sender-name {
            font-weight: bold;
            color: #007bff;
            font-size: 16px;
        }
        .sender-email {
            color: #666;
            font-size: 14px;
        }
        .message-content {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            border: 1px solid #ddd;
            margin: 20px 0;
        }
        .message-text {
            font-size: 16px;
            line-height: 1.6;
            margin: 0;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 14px;
        }
        .button {
            display: inline-block;
            background-color: #007bff;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            margin: 20px 0;
            font-weight: bold;
        }
        .button:hover {
            background-color: #0056b3;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📩 Nouveau Message</h1>
            <p>Plateforme Tawjih Ba3d Lbac</p>
        </div>

        <div class="message-info">
            <div class="sender-info">
                <div class="sender-name">
                    👤 {{ $messageSender->first_name }} {{ $messageSender->last_name }}
                </div>
                <div class="sender-email">
                    📧 {{ $messageSender->email }}
                </div>
            </div>
            
            <div style="color: #666; font-size: 14px;">
                                                    <p style="margin: 0; font-size: 14px; color: #666;">{{ $userMessage->created_at->format('d M Y à H:i') }}</p>
            </div>
        </div>

        <div class="message-content">
            <p class="message-text">{{ $userMessage->content }}</p>
        </div>

        <div style="text-align: center;">
            <a href="{{ config('app.url') }}" class="button">
                Répondre sur la plateforme
            </a>
        </div>

        <div class="footer">
            <p><strong>Tawjih Ba3d Lbac</strong></p>
            <p>Ceci est un message automatique. Pour répondre, connectez-vous à votre compte sur la plateforme.</p>
            <p style="font-size: 12px; color: #999;">
                Vous recevez cet email car quelqu'un vous a envoyé un message sur la plateforme Tawjih Ba3d Lbac.
            </p>
        </div>
    </div>
</body>
</html>
