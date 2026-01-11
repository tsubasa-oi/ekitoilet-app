import 'package:flutter/material.dart';

class LoadingIndicator extends StatelessWidget {
  final Color? color;

  const LoadingIndicator({super.key, this.color});

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          CircularProgressIndicator(
            color: color ?? Theme.of(context).primaryColor,
          ),
        ],
      ),
    );
  }
}

class LoadingOverlay extends StatelessWidget {
  final Color? lineColor;

  const LoadingOverlay({super.key, this.lineColor});

  @override
  Widget build(BuildContext context) {
    return Positioned(
      top: 0,
      left: 0,
      right: 0,
      child: LinearProgressIndicator(
        backgroundColor: Colors.transparent,
        color: lineColor ?? Theme.of(context).primaryColor,
      ),
    );
  }
}
