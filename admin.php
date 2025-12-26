<?php
session_start();

// Mot de passe admin - Changez-le !
$admin_password = "Mernache2024";

// Dossier où seront stockées les images
$upload_dir = "uploads/";
$data_file = "gallery_data.json";

// Vérifier la connexion
if (isset($_POST['login'])) {
    if ($_POST['password'] === $admin_password) {
        $_SESSION['admin_logged_in'] = true;
    } else {
        $error = "Mot de passe incorrect";
    }
}

// Déconnexion
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: admin.php');
    exit;
}

// Vérifier si l'admin est connecté
$logged_in = isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;

// Gérer l'upload d'image
if ($logged_in && isset($_FILES['new_image'])) {
    $file = $_FILES['new_image'];
    $category = $_POST['category'];
    $title = $_POST['title'];
    $description = $_POST['description'];
    
    // Vérifier le type de fichier
    $allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (in_array($file['type'], $allowed_types)) {
        // Créer le dossier uploads s'il n'existe pas
        if (!file_exists($upload_dir)) {
            mkdir($upload_dir, 0755, true);
        }
        
        // Générer un nom unique
        $filename = uniqid() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file['name']);
        $filepath = $upload_dir . $filename;
        
        if (move_uploaded_file($file['tmp_name'], $filepath)) {
            // Charger les images existantes
            $gallery_data = [];
            if (file_exists($data_file)) {
                $gallery_data = json_decode(file_get_contents($data_file), true);
            }
            
            // Ajouter la nouvelle image
            $new_image = [
                'id' => uniqid(),
                'filename' => $filename,
                'path' => $filepath,
                'category' => $category,
                'title' => $title,
                'description' => $description,
                'date' => date('Y-m-d H:i:s')
            ];
            
            $gallery_data[] = $new_image;
            
            // Sauvegarder
            file_put_contents($data_file, json_encode($gallery_data, JSON_PRETTY_PRINT));
            
            $success = "Image ajoutée avec succès !";
        } else {
            $error = "Erreur lors de l'upload";
        }
    } else {
        $error = "Type de fichier non autorisé. Utilisez JPG, PNG ou WebP.";
    }
}

// Supprimer une image
if ($logged_in && isset($_GET['delete'])) {
    $id_to_delete = $_GET['delete'];
    
    if (file_exists($data_file)) {
        $gallery_data = json_decode(file_get_contents($data_file), true);
        
        foreach ($gallery_data as $key => $image) {
            if ($image['id'] === $id_to_delete) {
                // Supprimer le fichier
                if (file_exists($image['path'])) {
                    unlink($image['path']);
                }
                // Supprimer de l'array
                unset($gallery_data[$key]);
                break;
            }
        }
        
        // Réindexer et sauvegarder
        $gallery_data = array_values($gallery_data);
        file_put_contents($data_file, json_encode($gallery_data, JSON_PRETTY_PRINT));
        
        $success = "Image supprimée avec succès !";
    }
}

// Charger les images existantes
$gallery_data = [];
if (file_exists($data_file)) {
    $gallery_data = json_decode(file_get_contents($data_file), true);
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Administration - Mernache Meubles</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #0E5B57 0%, #0A4743 100%);
            min-height: 100vh;
            color: #333;
        }
        
        .admin-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .header {
            background: white;
            padding: 30px;
            border-radius: 15px;
            margin-bottom: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: #0E5B57;
            margin-bottom: 10px;
        }
        
        .subtitle {
            color: #666;
            font-size: 14px;
        }
        
        .login-form {
            background: white;
            padding: 40px;
            border-radius: 15px;
            max-width: 400px;
            margin: 100px auto;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        .login-form input {
            width: 100%;
            padding: 12px;
            margin-bottom: 20px;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 16px;
        }
        
        .login-form button {
            background: #0E5B57;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            width: 100%;
            transition: background 0.3s;
        }
        
        .login-form button:hover {
            background: #0A4743;
        }
        
        .admin-panel {
            display: grid;
            grid-template-columns: 300px 1fr;
            gap: 30px;
        }
        
        .sidebar {
            background: white;
            padding: 25px;
            border-radius: 15px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .content {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .upload-form .form-group {
            margin-bottom: 20px;
        }
        
        .upload-form label {
            display: block;
            margin-bottom: 8px;
            color: #0E5B57;
            font-weight: 600;
        }
        
        .upload-form input,
        .upload-form select,
        .upload-form textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 14px;
        }
        
        .upload-form textarea {
            height: 100px;
            resize: vertical;
        }
        
        .upload-form button {
            background: #0E5B57;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            width: 100%;
            transition: background 0.3s;
        }
        
        .upload-form button:hover {
            background: #0A4743;
        }
        
        .gallery-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 30px;
        }
        
        .gallery-item {
            border: 1px solid #ddd;
            border-radius: 10px;
            overflow: hidden;
            transition: transform 0.3s;
        }
        
        .gallery-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .gallery-item img {
            width: 100%;
            height: 180px;
            object-fit: cover;
        }
        
        .gallery-item-info {
            padding: 15px;
        }
        
        .gallery-item-title {
            font-weight: 600;
            color: #0E5B57;
            margin-bottom: 5px;
        }
        
        .gallery-item-category {
            background: #f0f7f7;
            color: #0E5B57;
            padding: 3px 10px;
            border-radius: 20px;
            font-size: 12px;
            display: inline-block;
            margin-bottom: 10px;
        }
        
        .gallery-item-actions {
            display: flex;
            gap: 10px;
            margin-top: 15px;
        }
        
        .btn-delete {
            background: #dc3545;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            flex: 1;
        }
        
        .btn-edit {
            background: #0E5B57;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            flex: 1;
        }
        
        .alert {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        
        .alert-success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        
        .alert-error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
        
        .logout-btn {
            background: #dc3545;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            margin-top: 20px;
        }
        
        .stats {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin-top: 30px;
        }
        
        .stats h3 {
            color: #0E5B57;
            margin-bottom: 15px;
        }
        
        .stat-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #dee2e6;
        }
        
        @media (max-width: 768px) {
            .admin-panel {
                grid-template-columns: 1fr;
            }
            
            .gallery-list {
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            }
        }
    </style>
</head>
<body>
    <div class="admin-container">
        <?php if (!$logged_in): ?>
            <div class="login-form">
                <h2>Connexion Administrateur</h2>
                <p class="subtitle">Mernache Meubles - Gestion des images</p>
                
                <?php if (isset($error)): ?>
                    <div class="alert alert-error"><?php echo $error; ?></div>
                <?php endif; ?>
                
                <form method="POST">
                    <input type="password" name="password" placeholder="Mot de passe" required>
                    <button type="submit" name="login">Se connecter</button>
                </form>
            </div>
        <?php else: ?>
            <div class="header">
                <h1>Administration - Mernache Meubles</h1>
                <p class="subtitle">Gestion des images de la galerie</p>
                <a href="?logout" class="logout-btn">Déconnexion</a>
            </div>
            
            <?php if (isset($success)): ?>
                <div class="alert alert-success"><?php echo $success; ?></div>
            <?php endif; ?>
            
            <?php if (isset($error)): ?>
                <div class="alert alert-error"><?php echo $error; ?></div>
            <?php endif; ?>
            
            <div class="admin-panel">
                <div class="sidebar">
                    <h3>Ajouter une image</h3>
                    <form class="upload-form" method="POST" enctype="multipart/form-data">
                        <div class="form-group">
                            <label for="new_image">Image à uploader</label>
                            <input type="file" name="new_image" id="new_image" accept="image/*" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="category">Catégorie</label>
                            <select name="category" id="category" required>
                                <option value="salon">Salon</option>
                                <option value="cuisine">Cuisine</option>
                                <option value="chambre">Chambre</option>
                                <option value="dressing">Dressing</option>
                                <option value="bureau">Bureau</option>
                                <option value="enfant">Enfant</option>
                                <option value="autre">Autre</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="title">Titre</label>
                            <input type="text" name="title" id="title" placeholder="ex: Salon moderne avec meuble TV" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="description">Description</label>
                            <textarea name="description" id="description" placeholder="Description détaillée du projet"></textarea>
                        </div>
                        
                        <button type="submit">Ajouter l'image</button>
                    </form>
                    
                    <div class="stats">
                        <h3>Statistiques</h3>
                        <div class="stat-item">
                            <span>Images totales:</span>
                            <strong><?php echo count($gallery_data); ?></strong>
                        </div>
                        <div class="stat-item">
                            <span>Dossier uploads:</span>
                            <strong><?php echo is_dir($upload_dir) ? count(scandir($upload_dir))-2 : '0'; ?> fichiers</strong>
                        </div>
                    </div>
                </div>
                
                <div class="content">
                    <h3>Galerie actuelle (<?php echo count($gallery_data); ?> images)</h3>
                    
                    <?php if (empty($gallery_data)): ?>
                        <p>Aucune image dans la galerie. Ajoutez votre première image !</p>
                    <?php else: ?>
                        <div class="gallery-list">
                            <?php foreach (array_reverse($gallery_data) as $image): ?>
                                <div class="gallery-item">
                                    <img src="<?php echo htmlspecialchars($image['path']); ?>" 
                                         alt="<?php echo htmlspecialchars($image['title']); ?>">
                                    <div class="gallery-item-info">
                                        <div class="gallery-item-title"><?php echo htmlspecialchars($image['title']); ?></div>
                                        <div class="gallery-item-category"><?php echo htmlspecialchars($image['category']); ?></div>
                                        <p><?php echo htmlspecialchars($image['description']); ?></p>
                                        <div class="gallery-item-actions">
                                            <button class="btn-edit" onclick="editImage('<?php echo $image['id']; ?>')">Modifier</button>
                                            <a href="?delete=<?php echo $image['id']; ?>" 
                                               class="btn-delete" 
                                               onclick="return confirm('Supprimer cette image ?')">Supprimer</a>
                                        </div>
                                    </div>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
        <?php endif; ?>
    </div>
    
    <script>
        function editImage(id) {
            alert('Fonctionnalité de modification à venir. Pour l\'instant, supprimez et recréez l\'image.');
        }
        
        // Prévisualisation de l'image avant upload
        document.getElementById('new_image').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    // Créer une prévisualisation
                    const preview = document.createElement('img');
                    preview.src = e.target.result;
                    preview.style.maxWidth = '200px';
                    preview.style.marginTop = '10px';
                    
                    // Supprimer l'ancienne prévisualisation
                    const oldPreview = this.parentNode.querySelector('.preview');
                    if (oldPreview) oldPreview.remove();
                    
                    preview.className = 'preview';
                    this.parentNode.appendChild(preview);
                };
                reader.readAsDataURL(file);
            }
        });
    </script>
</body>
</html>