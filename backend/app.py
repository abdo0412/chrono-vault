"""
Watch Products Catalog - Flask Backend
=======================================
RESTful API for managing watch products with MySQL storage.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# ──────────────────────────────────────────────
# Database Configuration
# ──────────────────────────────────────────────

DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'user': os.getenv('DB_USER', 'root'),
    'password': os.getenv('DB_PASSWORD', ''),
    'database': os.getenv('DB_NAME', 'watch_catalog'),
    'port': int(os.getenv('DB_PORT', 3306))
}


def get_db_connection():
    """Create and return a new database connection."""
    try:
        connection = mysql.connector.connect(**DB_CONFIG)
        return connection
    except Error as e:
        print(f"Database connection error: {e}")
        return None


# ──────────────────────────────────────────────
# API Routes
# ──────────────────────────────────────────────

@app.route('/api/products', methods=['GET'])
def get_products():
    """
    GET /api/products
    Retrieve all products from the database.
    Optional query param: ?search=<term> for filtering by name.
    """
    search_term = request.args.get('search', '').strip()

    connection = get_db_connection()
    if not connection:
        return jsonify({
            'success': False,
            'error': 'Database connection failed. Please try again later.'
        }), 500

    try:
        cursor = connection.cursor(dictionary=True)

        if search_term:
            # ── Search Logic (Optional Question) ──
            # Products whose names START with the search term appear first,
            # followed by products that CONTAIN the term elsewhere.
            query = """
                SELECT *,
                    CASE
                        WHEN LOWER(name) LIKE LOWER(CONCAT(%s, '%%')) THEN 0
                        ELSE 1
                    END AS match_priority
                FROM products
                WHERE LOWER(name) LIKE LOWER(CONCAT('%%', %s, '%%'))
                ORDER BY match_priority ASC, name ASC
            """
            cursor.execute(query, (search_term, search_term))
        else:
            cursor.execute("SELECT * FROM products ORDER BY created_at DESC")

        products = cursor.fetchall()

        # Convert Decimal to float for JSON serialization
        for product in products:
            product['price'] = float(product['price'])
            product['created_at'] = product['created_at'].isoformat()
            # Remove the match_priority helper field if present
            product.pop('match_priority', None)

        return jsonify({
            'success': True,
            'products': products,
            'count': len(products)
        }), 200

    except Error as e:
        return jsonify({
            'success': False,
            'error': f'Failed to retrieve products: {str(e)}'
        }), 500

    finally:
        cursor.close()
        connection.close()


@app.route('/api/products', methods=['POST'])
def add_product():
    """
    POST /api/products
    Add a new watch product to the database.
    Expects JSON body: { name, description, price, image_url }
    """
    # ── Check content type ──
    if not request.is_json:
        return jsonify({
            'success': False,
            'error': 'Request must be JSON. Set Content-Type to application/json.'
        }), 400

    data = request.get_json()

    # ── Backend Validation ──
    errors = []

    # Name validation
    name = data.get('name', '').strip()
    if not name:
        errors.append('Product name is required.')
    elif len(name) < 2:
        errors.append('Product name must be at least 2 characters.')
    elif len(name) > 150:
        errors.append('Product name must not exceed 150 characters.')

    # Description validation
    description = data.get('description', '').strip()
    if not description:
        errors.append('Product description is required.')
    elif len(description) < 10:
        errors.append('Description must be at least 10 characters.')

    # Price validation
    price = data.get('price')
    if price is None or price == '':
        errors.append('Product price is required.')
    else:
        try:
            price = float(price)
            if price <= 0:
                errors.append('Price must be a positive number.')
            elif price > 9999999.99:
                errors.append('Price exceeds maximum allowed value.')
        except (ValueError, TypeError):
            errors.append('Price must be a valid number.')

    # Image URL validation
    image_url = data.get('image_url', '').strip()
    if not image_url:
        errors.append('Product image URL is required.')
    elif not (image_url.startswith('http://') or image_url.startswith('https://')):
        errors.append('Image URL must start with http:// or https://.')
    elif len(image_url) > 500:
        errors.append('Image URL must not exceed 500 characters.')

    # Return errors if any
    if errors:
        return jsonify({
            'success': False,
            'errors': errors
        }), 400

    # ── Insert into database ──
    connection = get_db_connection()
    if not connection:
        return jsonify({
            'success': False,
            'error': 'Database connection failed. Please try again later.'
        }), 500

    try:
        cursor = connection.cursor(dictionary=True)
        insert_query = """
            INSERT INTO products (name, description, price, image_url)
            VALUES (%s, %s, %s, %s)
        """
        cursor.execute(insert_query, (name, description, price, image_url))
        connection.commit()

        # Return the newly created product
        cursor.execute("SELECT * FROM products WHERE id = %s", (cursor.lastrowid,))
        new_product = cursor.fetchone()
        new_product['price'] = float(new_product['price'])
        new_product['created_at'] = new_product['created_at'].isoformat()

        return jsonify({
            'success': True,
            'message': 'Product added successfully!',
            'product': new_product
        }), 201

    except Error as e:
        connection.rollback()
        return jsonify({
            'success': False,
            'error': f'Failed to add product: {str(e)}'
        }), 500

    finally:
        cursor.close()
        connection.close()


@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """
    GET /api/products/<id>
    Retrieve a single product by ID.
    """
    connection = get_db_connection()
    if not connection:
        return jsonify({
            'success': False,
            'error': 'Database connection failed.'
        }), 500

    try:
        cursor = connection.cursor(dictionary=True)
        cursor.execute("SELECT * FROM products WHERE id = %s", (product_id,))
        product = cursor.fetchone()

        if not product:
            return jsonify({
                'success': False,
                'error': 'Product not found.'
            }), 404

        product['price'] = float(product['price'])
        product['created_at'] = product['created_at'].isoformat()

        return jsonify({
            'success': True,
            'product': product
        }), 200

    except Error as e:
        return jsonify({
            'success': False,
            'error': f'Failed to retrieve product: {str(e)}'
        }), 500

    finally:
        cursor.close()
        connection.close()


# ── Error Handlers ──

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': 'Endpoint not found.'
    }), 404


@app.errorhandler(405)
def method_not_allowed(error):
    return jsonify({
        'success': False,
        'error': 'HTTP method not allowed for this endpoint.'
    }), 405


@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        'success': False,
        'error': 'Internal server error. Please try again later.'
    }), 500


# ──────────────────────────────────────────────
# Run Server
# ──────────────────────────────────────────────

if __name__ == '__main__':
    print("=" * 50)
    print("  Watch Catalog API Server")
    print("  Running on http://localhost:5000")
    print("=" * 50)
    app.run(debug=True, host='0.0.0.0', port=5000)
