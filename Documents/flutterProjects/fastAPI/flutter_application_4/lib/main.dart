import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'PDF RAG App',
      theme: ThemeData(primarySwatch: Colors.blue),
      home: ChatScreen(),
    );
  }
}

class ChatScreen extends StatefulWidget {
  @override
  _ChatScreenState createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final TextEditingController _queryController = TextEditingController();
  String _responseText = '';
  bool _isLoading = false;

  Future<void> _sendQuery() async {
    setState(() {
      _isLoading = true;
      _responseText = "Loading...";
    });

    final query = _queryController.text.trim();
    if (query.isEmpty) {
      setState(() {
        _isLoading = false;
        _responseText = "Please enter a question.";
      });
      return;
    }
    try {
      final response = await http.post(
  Uri.parse('http://localhost:8000/query'), // Use localhost instead of 10.0.2.2
  headers: {'Content-Type': 'application/json'},
  body: jsonEncode({'query': query}),
);


      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        setState(() {
          _responseText = data['response'];
          _isLoading = false;
        });
      } else {
        setState(() {
          _isLoading = false;
          _responseText = "Error: ${response.statusCode}";
        });
      }
    } catch (e) {
      setState(() {
        _isLoading = false;
        _responseText = 'Error: $e';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('PDF RAG')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(
              controller: _queryController,
              decoration: InputDecoration(labelText: 'Ask a question'),
              onSubmitted: (_) => _sendQuery(),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: _isLoading ? null : _sendQuery,
              child: Text(_isLoading ? 'Loading...' : 'Ask'),
            ),
            const SizedBox(height: 20),
            Expanded(
              child: SingleChildScrollView(
                child: Text(_responseText),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
